// Gate resolution functions. These are used to determine if a gate is open or closed based on the current run state.
// Flag / soul / page gates. (Morality, background and phase gates removed.)
export function resolveFlagGate(gateFlags, worldFlags) {
  if (!gateFlags || gateFlags.length === 0) return true;
  return gateFlags.every((e) => {
    if (e.or) return e.or.some((f) => worldFlags.includes(f));
    if (e.and) return e.and.every((f) => worldFlags.includes(f));
    return worldFlags.includes(e.flag);
  });
}
export function resolveSoulGate(g, soul) {
  if (!g) return true;
  if (g.min != null && soul < g.min) return false;
  if (g.max != null && soul > g.max) return false;
  return true;
}
export function resolvePageGate(g, page) {
  if (!g) return true;
  if (g.min != null && page < g.min) return false;
  if (g.max != null && page > g.max) return false;
  return true;
}
// A whole `gate` object against the run state: stats, flags, soul and page. No gate = open.
export function evaluateGate(gate, state) {
  if (!gate) return true;
  const statsOk = !gate.stats || Object.entries(gate.stats).every(([s, min]) => (state.stats[s] ?? 0) >= min);
  return statsOk && resolveFlagGate(gate.flags, state.world_flags) && resolveSoulGate(gate.soul, state.soul_essence) && resolvePageGate(gate.page, state.current_page);
}
export const isSoulGateSet = (g) => !!g && (g.min != null || g.max != null);
// Morality system: deferred. Re-add resolveMoralityGate here when it returns.