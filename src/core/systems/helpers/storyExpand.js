// src/core/systems/helpers/storyExpand.js
// Build-time helpers (pure; used by story_builder, tools and the validator). They take the content tables as
// arguments so core never imports content. They never mutate their input.

// ── Pages from fractions ─────────────────────────────────────────────────────────────────────────────
const pageAt = (fraction, totalPages) => Math.round(fraction * totalPages);

// A window [from, to] given as fractions of total_pages -> a page gate { min, max? }.
// Page 1 is the intro, so min is never below 2. `to` null = open-ended (no max). Throws when total_pages is
// missing: a silent guess would put every event on the wrong pages.
export function windowRange(win, totalPages) {
  if (!Array.isArray(win)) return null;
  if (!Number.isFinite(totalPages)) throw new Error('windowRange: total_pages is required to turn fractions into pages.');
  const min = Math.max(2, pageAt(win[0], totalPages));
  if (win[1] == null) return { min };
  return { min, max: Math.max(min, pageAt(win[1], totalPages)) };
}

// Page gate for one phase name or a list of names: first start .. last end. Unknown names are ignored
// (the validator warns). Any open-ended phase makes the range open-ended (no max).
export function phaseRange(phases, PHASES, totalPages) {
  const wins = [].concat(phases ?? []).map((p) => PHASES?.[p]).filter(Boolean);
  if (!wins.length) return null;
  const from = Math.min(...wins.map((w) => w[0]));
  const to = wins.some((w) => w[1] == null) ? null : Math.max(...wins.map((w) => w[1]));
  const range = windowRange([from, to], totalPages);
  // A boundary page belongs to the EARLIER phase, so a phase that starts after 0 begins on the page after its boundary.
  if (from > 0) range.min = Math.max(2, pageAt(from, totalPages) + 1);
  if (range.max != null) range.max = Math.max(range.min, range.max);
  return range;
}

// Expands the authoring fields into gate / exclude:
//   phase: 'early' | ['early', 'mid']           -> gate.page (needs totalPages). A hand-written gate.page wins.
//   location: 'cloverleaf'                      -> gate.flags += enter flag (+ pass flag for pass-only districts)
//   district: 'blacksmith_quarter'              -> decides whether the pass flag is also needed
//   discovers: 'cloverleaf'                     -> exclude.flags = [{ or: [enter, deny] }] (unless you wrote an exclude)
// With no phase, the location's (or discovery's) own `window` supplies the page gate.
// The authoring fields stay on the event. totalPages is required: fractions can't become pages without it.
export function expandEvent(e, { PHASES, LOCATIONS }, totalPages) {
  if (!e || (e.phase == null && !e.location && !e.discovers)) return e;
  const loc = e.location ? LOCATIONS[e.location] : null;
  const disc = e.discovers ? LOCATIONS[e.discovers] : null;
  const place = loc ?? disc;

  // An unknown phase name is an authoring error (a stale 'mid', a typo). It must never silently become "eligible everywhere".
  const unknown = [].concat(e.phase ?? []).filter((p) => !Object.hasOwn(PHASES ?? {}, p));
  if (unknown.length) throw new Error(`Event '${e.id}' has unknown phase '${unknown.join("', '")}' (known: ${Object.keys(PHASES ?? {}).join(', ')}).`);

  const gate = { ...(e.gate ?? {}) };
  if (!gate.page) {
    let range = null;
    if (e.phase != null) range = phaseRange(e.phase, PHASES, totalPages);
    else if (place?.window) range = windowRange(place.window, totalPages);
    if (range) gate.page = range;
  }
  if (loc) {
    const needed = [loc.enter];
    if (loc.pass && e.district && !(loc.open_districts ?? []).includes(e.district)) needed.push(loc.pass);
    gate.flags = [...(gate.flags ?? []), ...needed.map((flag) => ({ flag }))];
  }

  // Exclude flags are ANDed, so an authored exclude can't be merged with the OR entry: the authored one wins.
  let exclude = e.exclude;
  if (disc && !exclude?.flags?.length) exclude = { ...(exclude ?? {}), flags: [{ or: [disc.enter, disc.deny] }] };

  return { ...e, ...(Object.keys(gate).length ? { gate } : {}), ...(exclude !== e.exclude ? { exclude } : {}) };
}

// Tier names in outcomes -> numbers. 'small' -> tiers[field].small, '-small' -> its negative.
// Numbers pass through. An unknown name is left as written so the validator can flag it.
const tierValue = (field, v, tiers) => {
  if (typeof v !== 'string') return v;
  const m = /^(-?)([a-z_]+)$/.exec(v.trim());
  const n = m ? tiers[field]?.[m[2]] : undefined;
  return n == null ? v : (m[1] ? -n : n);
};
// A field written as a tier name that resolved to a number (exp, soul_delta or gold_delta) is listed in `tiered` on the
// outcome. The engine scales only those fields with progression (choiceProcessor); raw numbers are never listed,
// so they never scale.
const resolveOutcome = (o, tiers) => {
  if (!o) return o;
  const out = { ...o };
  const tiered = [];
  if (o.exp !== undefined) {
    out.exp = tierValue('exp', o.exp, tiers);
    if (typeof o.exp === 'string' && typeof out.exp === 'number') tiered.push('exp');
  }
  if (o.soul_delta !== undefined) {
    out.soul_delta = tierValue('soul', o.soul_delta, tiers);
    if (typeof o.soul_delta === 'string' && typeof out.soul_delta === 'number') tiered.push('soul_delta');
  }
  if (o.gold_delta !== undefined) {
    out.gold_delta = tierValue('gold', o.gold_delta, tiers);
    if (typeof o.gold_delta === 'string' && typeof out.gold_delta === 'number') tiered.push('gold_delta');
  }
  if (tiered.length) out.tiered = tiered;
  return out;
};
const resolveChoice = (c, tiers) => ({
  ...c,
  ...(c.outcome ? { outcome: resolveOutcome(c.outcome, tiers) } : {}),
  ...(c.on_success ? { on_success: resolveOutcome(c.on_success, tiers) } : {}),
  ...(c.on_failure ? { on_failure: resolveOutcome(c.on_failure, tiers) } : {}),
});

// Works on flat events ({ choices }) and node graphs ({ nodes: [{ choices }] }).
export function resolveTiers(e, tiers) {
  if (!e) return e;
  return {
    ...e,
    ...(Array.isArray(e.choices) ? { choices: e.choices.map((c) => resolveChoice(c, tiers)) } : {}),
    ...(Array.isArray(e.nodes) ? { nodes: e.nodes.map((n) => (n.choices ? { ...n, choices: n.choices.map((c) => resolveChoice(c, tiers)) } : n)) } : {}),
  };
}

// Marks chained tales for the engine. A tale with `chain_head` is a member of that chain; the tale the members point at is
// the chain's entry. Authors only write `chain_head` (members) and `chain_end: true` (the final event). Idempotent; never mutates.
export function stampChains(tales) {
  const heads = new Set((tales ?? []).filter((t) => t.chain_head).map((t) => t.chain_head));
  return (tales ?? []).map((t) => {
    if (t.chain_head) return { ...t, chain_id: t.chain_head };
    if (heads.has(t.id)) return { ...t, chain_id: t.id, chain_entry: true };
    return t;
  });
}