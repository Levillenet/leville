import { describe, expect, test } from 'bun:test';
import { heatPumpOutdoor } from '../src/lib/heatPumpOutdoor';
import { readOutdoorTemperature } from '../supabase/functions/_shared/readOutdoorTemperature';

const now = Date.parse('2026-12-15T06:00:00Z');
const measuredAt = new Date(now - 60_000).toISOString();
const response = (data: unknown) => (async () => new Response(JSON.stringify(data))) as typeof fetch;

describe('heat-pump chart outdoor source', () => {
  test('own sensor wins over weather estimate, including freezing values', () => {
    expect(heatPumpOutdoor({ shelly_outdoor_temp: -16.9, shelly_measured_at: measuredAt, actual_outdoor_temp: -18.3 })).toEqual({ temperature: -16.9, source: 'Levin keskusta · oma anturi', measuredAt });
  });
  test('zero is a valid own measurement', () => {
    expect(heatPumpOutdoor({ shelly_outdoor_temp: 0, actual_outdoor_temp: -1 }).temperature).toBe(0);
  });
  test('old history remains an explicitly labeled estimate', () => {
    expect(heatPumpOutdoor({ actual_outdoor_temp: -18.3 })).toEqual({ temperature: -18.3, source: 'Open-Meteo · arvio', measuredAt: null });
  });
  test('missing sources leave a gap, not a MELCloud substitution', () => {
    const point = { outdoor_temperature: -14, actual_outdoor_temp: null };
    expect(heatPumpOutdoor(point).temperature).toBeNull();
  });
  test('hourly sensor average takes priority independently of estimate', () => {
    expect(heatPumpOutdoor({ shelly_outdoor_temp: (-16 + -18) / 2, actual_outdoor_temp: -20 }).temperature).toBe(-17);
  });
  test('historical own measurements do not expire when viewed later', () => {
    expect(heatPumpOutdoor({ shelly_outdoor_temp: -16, shelly_measured_at: '2025-12-01T00:00:00Z', actual_outdoor_temp: -18 }).source).toBe('Levin keskusta · oma anturi');
  });
});

describe('cached sensor read cannot break pump work', () => {
  test('fresh own measurement preserves timestamp', async () => {
    expect(await readOutdoorTemperature('https://example.test', response({ temperature: -16.9, measuredAt }), () => now)).toEqual({ temperature: -16.9, measuredAt });
  });
  test('stale readings are rejected at recording time', async () => {
    expect(await readOutdoorTemperature('https://example.test', response({ temperature: -16, measuredAt: new Date(now - 31 * 60_000).toISOString() }), () => now)).toBeNull();
  });
  test('missing, implausible and malformed readings are rejected', async () => {
    for (const data of [{ temperature: null, measuredAt: null }, { temperature: 57, measuredAt }, { temperature: -16, measuredAt: 'bad' }]) {
      expect(await readOutdoorTemperature('https://example.test', response(data), () => now)).toBeNull();
    }
  });
  test('network errors, timeouts and error responses return null without throwing', async () => {
    for (const fetcher of [(async () => { throw new Error('network failure'); }) as typeof fetch, (async () => { throw new DOMException('timeout', 'TimeoutError'); }) as typeof fetch, (async () => new Response('', { status: 503 })) as typeof fetch]) {
      expect(await readOutdoorTemperature('https://example.test', fetcher, () => now)).toBeNull();
    }
  });
  test('reads cached service once per call with a timeout', async () => {
    let calls = 0;
    const fetcher = (async (url, options) => {
      calls++;
      expect(url).toBe('https://example.test/functions/v1/outdoor-temperature');
      expect(options?.signal).toBeInstanceOf(AbortSignal);
      return new Response(JSON.stringify({ temperature: 0, measuredAt }));
    }) as typeof fetch;
    expect((await readOutdoorTemperature('https://example.test', fetcher, () => now))?.temperature).toBe(0);
    expect(calls).toBe(1);
  });
});
