// Which device actions a read-only (viewer) session may run. Everything else
// changes real equipment or stored connections and needs a full admin session
// or the scheduler secret.

const HOMEY_READ_ACTIONS = new Set([
  "getDevices",
  "getFloorHeatingDevices",
  "getHomeys",
  "getConnectedHomeys",
]);

export function isHomeyReadAction(action: unknown): boolean {
  return typeof action === "string" && HOMEY_READ_ACTIONS.has(action);
}

/** Heat pumps: viewers may only read (GET, or the history query). */
export function isHeatPumpReadRequest(method: string, queryAction: string | null): boolean {
  return method === "GET" || queryAction === "getHistory";
}
