// Pure rules for turning a Shelly cloud device state into a public outdoor reading.
export const SENSOR_KEY = "temperature:101";
export const MAX_AGE_SECONDS = 30 * 60;
export const MIN_PLAUSIBLE_C = -55;
export const MAX_PLAUSIBLE_C = 40;

export interface OutdoorReading {
  temperature: number;
  measuredAt: string;
}

/** Returns a reading only when the device is online, the value is plausible outdoor air and it is fresh. */
export function outdoorReading(device: unknown, nowMs: number): OutdoorReading | null {
  if (!device || typeof device !== "object") return null;
  const d = device as { online?: unknown; status?: Record<string, unknown> };
  if (d.online !== 1 || !d.status) return null;
  const sensor = d.status[SENSOR_KEY] as { tC?: unknown } | undefined;
  const tC = sensor?.tC;
  if (typeof tC !== "number" || !Number.isFinite(tC)) return null;
  if (tC < MIN_PLAUSIBLE_C || tC > MAX_PLAUSIBLE_C) return null;
  const ts = d.status.ts;
  if (typeof ts !== "number" || !Number.isFinite(ts)) return null;
  const ageSeconds = nowMs / 1000 - ts;
  if (ageSeconds > MAX_AGE_SECONDS || ageSeconds < -300) return null;
  return { temperature: Math.round(tC * 10) / 10, measuredAt: new Date(ts * 1000).toISOString() };
}
