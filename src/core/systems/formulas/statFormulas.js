// src/core/systems/formulas/statFormulas.js
// Only the base check curve remains (no stat buffs).
export function getBaseSuccessPercent(statValue, config) {
  const rawBase = config.intercept + statValue * config.rate;
  const cappedBase = Math.min(config.softCap, rawBase);
  let overcapBonus = 0;
  if (statValue > config.hardCap) {
    overcapBonus = Math.floor((statValue - config.hardCap) / config.overcapStep) * config.overcapRate;
  }
  return { basePercent: Math.min(90, cappedBase + overcapBonus), cappedBase, overcapBonus };
}
