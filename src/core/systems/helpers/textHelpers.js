import { resolveFlagGate } from '../gates/conditionGates';
const PATTERN = /\{(\w+)\}/g;

export function resolveNodeText(baseText, variants, worldFlags) {
  if (variants) for (const v of variants) if (resolveFlagGate(v.flags, worldFlags)) return v.text;
  return baseText;
}
export function interpolateText(text, vars = {}) {
  if (!text) return text;
  return text.replace(PATTERN, (m, k) => (vars[k] != null ? String(vars[k]) : m));
}
export function buildVars(run, extra = null) {
  return {
    gold: run.gold, soul_essence: run.soul_essence, player_name: run.player_name, host_name: run.host_name || run.player_name,
    cha: run.stats.cha, str: run.stats.str, int: run.stats.int, vit: run.stats.vit,
    ...(extra ?? {}),
  };
}
