// src/core/systems/endingMatcher.js
// Condition fields: reason?, flags_required?, flags_excluded?, min/max_{str,int,cha,vit,gold,soul_essence}
const FIELDS = ['reason', 'flags_required', 'flags_excluded', 'min_cha', 'max_cha', 'min_str', 'max_str', 'min_int', 'max_int', 'min_vit', 'max_vit', 'min_gold', 'max_gold', 'min_soul_essence', 'max_soul_essence'];

const specificity = (c) => (c ? FIELDS.filter((f) => c[f] != null && !(Array.isArray(c[f]) && c[f].length === 0)).length : 0);

export function matchesCondition(c, s, reason = null) {
  if (!c) return true;
  if (reason != null && c.reason != null && c.reason !== reason) return false;
  if (c.flags_required?.length && !c.flags_required.every((f) => s.world_flags.includes(f))) return false;
  if (c.flags_excluded?.length && c.flags_excluded.some((f) => s.world_flags.includes(f))) return false;
  for (const k of ['cha', 'str', 'int', 'vit']) {
    if (c[`min_${k}`] != null && s.stats[k] < c[`min_${k}`]) return false;
    if (c[`max_${k}`] != null && s.stats[k] > c[`max_${k}`]) return false;
  }
  if (c.min_gold != null && s.gold < c.min_gold) return false;
  if (c.max_gold != null && s.gold > c.max_gold) return false;
  if (c.min_soul_essence != null && s.soul_essence < c.min_soul_essence) return false;
  if (c.max_soul_essence != null && s.soul_essence > c.max_soul_essence) return false;
  return true;
}
// Highest `priority` wins (default 0), then the most specific condition; ties go to the first authored.
export function findBestMatch(pool, state, reason = null) {
  let best = null, bestPrio = -Infinity, bestSpec = -1;
  for (const e of pool ?? []) {
    if (!matchesCondition(e.condition, state, reason)) continue;
    const prio = e.priority ?? 0;
    const sp = specificity(e.condition);
    if (prio > bestPrio || (prio === bestPrio && sp > bestSpec)) { best = e; bestPrio = prio; bestSpec = sp; }
  }
  return best;
}
export const findAllMatches = (pool, state) => (pool ?? []).filter((e) => matchesCondition(e.condition, state));