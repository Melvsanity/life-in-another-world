export const INITIAL_LIFETIME = { score: 0, soul: 0, gold: 0, best_score: 0, best_soul: 0, best_gold: 0 };
// Gains only (positive outcome deltas). Choice costs live in entry.cost, never counted here.
export function sumRunGains(history = []) {
  let soul = 0, gold = 0;
  for (const e of history ?? []) {
    if ((e.soul_delta ?? 0) > 0) soul += e.soul_delta;
    if ((e.gold_delta ?? 0) > 0) gold += e.gold_delta;
  }
  return { soul, gold };
}
export function addFinishedRun(lifetime, { score = 0, soul = 0, gold = 0 }) {
  const l = { ...INITIAL_LIFETIME, ...(lifetime ?? {}) };
  return {
    score: l.score + score, soul: l.soul + soul, gold: l.gold + gold,
    best_score: Math.max(l.best_score, score), best_soul: Math.max(l.best_soul, soul), best_gold: Math.max(l.best_gold, gold),
  };
}
