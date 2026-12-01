import { test, expect } from 'bun:test';
import { vaneOptions, validVaneDelay, vaneDecision, vanePayload, vaneCommandAccepted, vaneStateSafe, type VaneConfig } from '../supabase/functions/_shared/vaneRecovery';
import { createAdminToken } from '../supabase/functions/_shared/adminCredential';
import { isAdminRequest } from '../supabase/functions/_shared/authGuard';

const now = Date.parse('2026-12-01T10:00:00Z');
const options = vaneOptions({ ModelSupportsVaneVertical: true, ModelSupportsVaneHorizontal: true, SwingFunction: true });
const config: VaneConfig = { vane_auto_recovery: true, vane_vertical_default: 3, vane_horizontal_default: 3, vane_recovery_delay_minutes: 60, pending_vane_recovery_at: null };
const state = { VaneVertical: 1, VaneHorizontal: 5 };

test('delay is 15–180 minutes in 15 minute steps', () => {
  expect(validVaneDelay(15)).toBe(true); expect(validVaneDelay(180)).toBe(true);
  for (const value of [0, 14, 16, 181, 195, '60', null]) expect(validVaneDelay(value)).toBe(false);
});
test('separate pumps retain separate defaults', () => {
  expect(vaneDecision(config, state, options, now, false).changes).toEqual({ VaneVertical: 3, VaneHorizontal: 3 });
  expect(vaneDecision({ ...config, vane_vertical_default: 5, vane_horizontal_default: null }, state, options, now, false).changes).toEqual({ VaneVertical: 5 });
});
test('first mismatch starts a 60 minute timer', () => {
  expect(vaneDecision(config, state, options, now, false).pendingAt).toBe('2026-12-01T11:00:00.000Z');
});
test('timer does not restart when a guest changes direction again', () => {
  const pending = { ...config, pending_vane_recovery_at: '2026-12-01T11:00:00.000Z' };
  expect(vaneDecision(pending, { ...state, VaneVertical: 2 }, options, now + 30 * 60000, false).pendingAt).toBe(pending.pending_vane_recovery_at);
});
test('restored defaults cancel timer', () => {
  expect(vaneDecision({ ...config, pending_vane_recovery_at: '2026-12-01T11:00:00Z' }, { VaneVertical: 3, VaneHorizontal: 3 }, options, now, false).pendingAt).toBeNull();
});
test('disabling recovery cancels timer', () => {
  expect(vaneDecision({ ...config, vane_auto_recovery: false, pending_vane_recovery_at: '2026-12-01T11:00:00Z' }, state, options, now, false).pendingAt).toBeNull();
});
test('defrost blocks due commands and preserves timer', () => {
  const pending = { ...config, pending_vane_recovery_at: '2026-12-01T09:00:00Z' };
  expect(vaneDecision(pending, state, options, now, true)).toMatchObject({ due: false, pendingAt: pending.pending_vane_recovery_at });
  expect(vaneDecision(pending, state, options, now, false).due).toBe(true);
});
test('unsupported horizontal direction is never sent', () => {
  const verticalOnly = vaneOptions({ ModelSupportsVaneVertical: true });
  expect(vaneDecision(config, state, verticalOnly, now, false).changes).toEqual({ VaneVertical: 3 });
  expect(vaneOptions({ ModelSupportsVaneVertical: true }, true).vertical).toEqual([]);
});
test('only supported swing values appear', () => {
  expect(options.vertical).toEqual([0,1,2,3,4,5,7]);
  expect(options.horizontal).toEqual([0,1,2,3,4,5,8,12]);
  expect(vaneOptions({ ModelSupportsVaneVertical: true }).vertical).not.toContain(7);
});
test('unreadable state preserves a pending timer without sending', () => {
  const pending = { ...config, pending_vane_recovery_at: '2026-12-01T09:00:00Z' };
  expect(vaneDecision(pending, {}, options, now, false)).toMatchObject({ pendingAt: pending.pending_vane_recovery_at, due: false });
});
test('direction payload preserves all other device settings and uses only vane flags', () => {
  const current = { Power: true, SetTemperature: 22, SetFanSpeed: 4, OperationMode: 1, VaneVertical: 1, VaneHorizontal: 5, EffectiveFlags: 0xFFFF };
  expect(vanePayload(current, { VaneVertical: 3 })).toEqual({ ...current, VaneVertical: 3, EffectiveFlags: 0x10, HasPendingCommand: true });
  expect(vanePayload(current, { VaneHorizontal: 3 }).EffectiveFlags).toBe(0x100);
  expect(vanePayload(current, { VaneHorizontal: 3, VaneVertical: 3 }).EffectiveFlags).toBe(0x110);
});
test('errors and ambiguous command responses are never recorded as success', () => {
  expect(vaneCommandAccepted({ VaneVertical: 3 }, { VaneVertical: 3 })).toBe(true);
  for (const response of [null, {}, { ErrorId: 1, VaneVertical: 3 }, { Success: false, VaneVertical: 3 }, { VaneVertical: 1 }]) expect(vaneCommandAccepted(response, { VaneVertical: 3 })).toBe(false);
});
test('stale, off, pending or defrosting devices are not controlled', () => {
  const live = { Power: true, LastCommunication: '2026-12-01T09:59:00Z' };
  expect(vaneStateSafe(live, now, false)).toBe(true);
  expect(vaneStateSafe(live, now, true)).toBe(false);
  expect(vaneStateSafe({ ...live, Power: false }, now, false)).toBe(false);
  expect(vaneStateSafe({ ...live, HasPendingCommand: true }, now, false)).toBe(false);
  expect(vaneStateSafe({ ...live, LastCommunication: '2026-12-01T09:00:00Z' }, now, false)).toBe(false);
});

test('settings-write guard accepts admins but rejects viewers and signed-out requests', async () => {
  const original = Reflect.get(globalThis, 'Deno');
  // Synthetic test key, not an application credential.
  Reflect.set(globalThis, 'Deno', { env: { get: (name: string) => name === 'ADMIN_PASSWORD' ? 'test-only-vane-signing-key' : undefined } });
  try {
    const admin = await createAdminToken('admin');
    const viewer = await createAdminToken('viewer');
    if (!admin || !viewer) throw new Error('Test token creation failed');
    const request = (token: string) => new Request('https://leville.net', { headers: { 'x-admin-password': token } });
    expect(await isAdminRequest(request(admin), {}, { allowViewer: false })).toBe(true);
    expect(await isAdminRequest(request(viewer), {}, { allowViewer: false })).toBe(false);
    expect(await isAdminRequest(request(''), {}, { allowViewer: false })).toBe(false);
  } finally {
    if (original === undefined) Reflect.deleteProperty(globalThis, 'Deno');
    else Reflect.set(globalThis, 'Deno', original);
  }
});