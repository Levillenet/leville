import { outdoorReading, type OutdoorReading } from "./shellyTemp.ts";

// Reuse the public cached sensor service; failures must never interrupt pump work.
export async function readOutdoorTemperature(
  baseUrl: string,
  fetcher: typeof fetch = fetch,
  now: () => number = Date.now,
): Promise<OutdoorReading | null> {
  try {
    const response = await fetcher(`${baseUrl}/functions/v1/outdoor-temperature`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return outdoorReading({
      online: 1,
      status: {
        "temperature:101": { tC: data?.temperature },
        ts: typeof data?.measuredAt === "string" ? Date.parse(data.measuredAt) / 1000 : NaN,
      },
    }, now());
  } catch {
    return null;
  }
}