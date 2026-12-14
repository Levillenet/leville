import { describe, expect, test } from "bun:test";
import { outdoorReading } from "../supabase/functions/_shared/shellyTemp.ts";

const now = 1_797_275_500_000;
const ts = now / 1000 - 60;
const device = (over: Record<string, unknown> = {}, status: Record<string, unknown> = {}) => ({
  online: 1,
  status: { "temperature:100": { tC: 57.7 }, "temperature:101": { tC: -19.54 }, ts, ...status },
  ...over,
});

describe("outdoorReading", () => {
  test("uses the outdoor sensor, not the heating water sensor", () => {
    expect(outdoorReading(device(), now)).toEqual({
      temperature: -19.5,
      measuredAt: new Date(ts * 1000).toISOString(),
    });
  });
  test("offline device gives no reading", () => {
    expect(outdoorReading(device({ online: 0 }), now)).toBeNull();
  });
  test("measurement older than 30 minutes is not shown as current", () => {
    expect(outdoorReading(device({}, { ts: now / 1000 - 31 * 60 }), now)).toBeNull();
    expect(outdoorReading(device({}, { ts: now / 1000 - 29 * 60 }), now)).not.toBeNull();
  });
  test("implausible outdoor values are rejected", () => {
    expect(outdoorReading(device({}, { "temperature:101": { tC: 57.7 } }), now)).toBeNull();
    expect(outdoorReading(device({}, { "temperature:101": { tC: null } }), now)).toBeNull();
  });
  test("missing or malformed state gives no reading", () => {
    expect(outdoorReading(null, now)).toBeNull();
    expect(outdoorReading({ online: 1 }, now)).toBeNull();
  });
});
