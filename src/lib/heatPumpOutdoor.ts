interface OutdoorHistoryPoint {
  shelly_outdoor_temp?: number | null;
  shelly_measured_at?: string | null;
  actual_outdoor_temp: number | null;
}

// Historical measurements are judged when recorded, not against today's clock.
export function heatPumpOutdoor(point: OutdoorHistoryPoint) {
  if (typeof point.shelly_outdoor_temp === "number" && Number.isFinite(point.shelly_outdoor_temp)) {
    return { temperature: point.shelly_outdoor_temp, source: "Levin keskusta · oma anturi", measuredAt: point.shelly_measured_at ?? null };
  }
  if (typeof point.actual_outdoor_temp === "number" && Number.isFinite(point.actual_outdoor_temp)) {
    return { temperature: point.actual_outdoor_temp, source: "Open-Meteo · arvio", measuredAt: null };
  }
  return { temperature: null, source: null, measuredAt: null };
}