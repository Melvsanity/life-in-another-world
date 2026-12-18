// src/core/systems/formulas/levelFormulas.js
export function expToNext(level, cfg) {
  const n = Math.max(0, level - 1);
  return Math.max(1, Math.round(cfg.expBase + cfg.expStep * n + (cfg.expCurve ?? 0) * n * n));
}
export function totalExpToReach(level, cfg) {
  let t = 0;
  for (let l = 1; l < level; l++) t += expToNext(l, cfg);
  return t;
}
export function applyExp(level, exp, gained, cfg) {
  let lv = level, xp = exp + gained, points = 0;
  while (lv < cfg.maxLevel && xp >= expToNext(lv, cfg)) { xp -= expToNext(lv, cfg); lv += 1; points += cfg.pointsPerLevel; }
  if (lv >= cfg.maxLevel) xp = 0;
  return { level: lv, exp: xp, points };
}
