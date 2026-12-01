// MELCloud ATA values/flags verified against pymelcloud 2.11.0 ata_device.py.
export interface VaneCapabilities {
  ModelSupportsVaneVertical?: boolean;
  ModelSupportsVaneHorizontal?: boolean;
  SwingFunction?: boolean;
}

export interface VaneState extends VaneCapabilities {
  VaneVertical?: number;
  VaneHorizontal?: number;
  Power?: boolean;
  LastCommunication?: string;
  HasPendingCommand?: boolean;
}

export interface VaneConfig {
  vane_auto_recovery: boolean;
  vane_vertical_default: number | null;
  vane_horizontal_default: number | null;
  vane_recovery_delay_minutes: number;
  pending_vane_recovery_at: string | null;
}

export function vaneOptions(device: VaneCapabilities, hidden = false) {
  return {
    vertical: !hidden && device.ModelSupportsVaneVertical === true
      ? [0, 1, 2, 3, 4, 5, ...(device.SwingFunction ? [7] : [])] : [],
    horizontal: !hidden && device.ModelSupportsVaneHorizontal === true
      ? [0, 1, 2, 3, 4, 5, 8, ...(device.SwingFunction ? [12] : [])] : [],
  };
}

export function validVaneDelay(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 15 && value <= 180 && value % 15 === 0;
}

// null means the corresponding axis is intentionally unmanaged.
export function vaneChanges(config: VaneConfig, state: VaneState, options: ReturnType<typeof vaneOptions>) {
  const changes: { VaneVertical?: number; VaneHorizontal?: number } = {};
  if (config.vane_vertical_default !== null && options.vertical.includes(config.vane_vertical_default)
    && typeof state.VaneVertical === 'number' && state.VaneVertical !== config.vane_vertical_default) {
    changes.VaneVertical = config.vane_vertical_default;
  }
  if (config.vane_horizontal_default !== null && options.horizontal.includes(config.vane_horizontal_default)
    && typeof state.VaneHorizontal === 'number' && state.VaneHorizontal !== config.vane_horizontal_default) {
    changes.VaneHorizontal = config.vane_horizontal_default;
  }
  return changes;
}

export function vaneDecision(config: VaneConfig, state: VaneState, options: ReturnType<typeof vaneOptions>,
  now: number, blocked: boolean) {
  const changes = vaneChanges(config, state, options);
  const managedVertical = config.vane_vertical_default !== null && options.vertical.includes(config.vane_vertical_default);
  const managedHorizontal = config.vane_horizontal_default !== null && options.horizontal.includes(config.vane_horizontal_default);
  // Unreadable state is not evidence that the guest restored the default.
  const readable = (!managedVertical || typeof state.VaneVertical === 'number')
    && (!managedHorizontal || typeof state.VaneHorizontal === 'number');
  if (!config.vane_auto_recovery || (!managedVertical && !managedHorizontal)) {
    return { pendingAt: null, due: false, changes };
  }
  if (!readable) return { pendingAt: config.pending_vane_recovery_at, due: false, changes };
  if (Object.keys(changes).length === 0) return { pendingAt: null, due: false, changes };
  if (blocked || !validVaneDelay(config.vane_recovery_delay_minutes)) {
    return { pendingAt: config.pending_vane_recovery_at, due: false, changes };
  }
  const pendingAt = config.pending_vane_recovery_at
    ?? new Date(now + config.vane_recovery_delay_minutes * 60000).toISOString();
  return { pendingAt, due: Date.parse(pendingAt) <= now, changes };
}

export function vanePayload(current: Record<string, unknown>, changes: { VaneVertical?: number; VaneHorizontal?: number }) {
  return {
    ...current,
    ...changes,
    EffectiveFlags: (changes.VaneVertical !== undefined ? 0x10 : 0) | (changes.VaneHorizontal !== undefined ? 0x100 : 0),
    HasPendingCommand: true,
  };
}

export function vaneCommandAccepted(result: unknown, changes: { VaneVertical?: number; VaneHorizontal?: number }): boolean {
  if (!result || typeof result !== 'object' || Object.keys(changes).length === 0) return false;
  const r = result as Record<string, unknown>;
  if (r.ErrorId != null && r.ErrorId !== 0) return false;
  if (r.ErrorMessage || r.Success === false) return false;
  return Object.entries(changes).every(([axis, value]) => r[axis] === value);
}

export function vaneStateSafe(state: VaneState, now: number, blocked: boolean) {
  const last = state.LastCommunication ? Date.parse(state.LastCommunication) : NaN;
  return !blocked && state.Power === true && !state.HasPendingCommand
    && Number.isFinite(last) && now - last <= 30 * 60000 && last <= now + 60000;
}