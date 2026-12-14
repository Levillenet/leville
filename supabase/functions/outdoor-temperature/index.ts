import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { outdoorReading, SENSOR_KEY, type OutdoorReading } from "../_shared/shellyTemp.ts";

// Public, read-only: returns only the outdoor temperature and its measurement time.
const SHELLY_HOST = "https://shelly-51-eu.shelly.cloud";
const DEVICE_ID = "ccba97c876a8";
const CACHE_MS = 2 * 60 * 1000; // Shelly allows 1 request/second; visitors share one cached read.

let cached: { at: number; reading: OutdoorReading | null } | null = null;
let inFlight: Promise<OutdoorReading | null> | null = null;

async function readShelly(): Promise<OutdoorReading | null> {
  const key = Deno.env.get("SHELLY_AUTH_KEY");
  if (!key) throw new Error("SHELLY_AUTH_KEY is not configured");
  const res = await fetch(`${SHELLY_HOST}/v2/devices/api/get?auth_key=${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids: [DEVICE_ID], select: ["status"], pick: { status: [SENSOR_KEY, "ts"] } }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Shelly request failed [${res.status}]: ${body.slice(0, 300)}`);
  }
  const data = await res.json();
  return outdoorReading(Array.isArray(data) ? data[0] : null, Date.now());
}

async function getReading(): Promise<OutdoorReading | null> {
  const now = Date.now();
  if (cached && now - cached.at < CACHE_MS) return cached.reading;
  if (!inFlight) {
    inFlight = readShelly()
      .then((reading) => {
        cached = { at: Date.now(), reading };
        return reading;
      })
      .catch((err) => {
        console.error("outdoor-temperature:", err instanceof Error ? err.message : err);
        // Back off briefly on failure; never serve an old value as current.
        cached = { at: Date.now() - CACHE_MS + 30_000, reading: null };
        return null;
      })
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const reading = await getReading();
  return new Response(JSON.stringify(reading ?? { temperature: null, measuredAt: null }), {
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=120" },
  });
});
