// src/core/systems/eventScheduler.js
// Order of decisions (first match wins):
//   1. Checkpoint                     (the Endpoint also waits for a flagged-but-unstarted arc)
//   2. Active arc                     its next chapter once the gap has passed, else a random filler (never a tale)
//   3. Arc start                      deterministic: owned arc whose opener flag is set and whose gap has passed
//   4. Opener lane                    owned arcs' opener tales: a chance that ramps to 100% by the end of their window
//   5. Discovery lane                 undiscovered locations: a chance that ramps up (capped) while their window is open
//   6. Forced-tale floor              after maxConsecutiveRandom random events in a row
//   7. Share roll over buckets        'tale' + one bucket per random category, shares by phase (pc.phaseShares)
//   8. Scope pick inside the bucket   location events vs generic ones (pc.locationShare), then uniform
//   9. Fallback                       relax random-event cooldowns, then poolEmptyEvent
// Pure. Arc side-effects (arcLosers, arcGateMetPatches) are returned for gameEngine to apply.
import { resolveFlagGate, resolveSoulGate, resolvePageGate } from './gates/conditionGates';
import { isExcluded } from './helpers/eventHelpers';
import { phaseWeights, progressOf } from './helpers/progressHelpers';
import { isOwned } from './queries/anthologyQueries';
import { EVENT_CATEGORY, EVENT_CATEGORIES } from '../data/constants';

const TALE_BUCKET = 'tale';
// An event with a missing or unknown category is treated as a filler (the validator warns about it).
const categoryOf = (e) => (EVENT_CATEGORIES.has(e.category) ? e.category : EVENT_CATEGORY.FILLER);

// ── Checkpoints ──────────────────────────────────────────────────────────────────────────────────────
// First unresolved phase whose (rolled) page has been reached. Because the roll is always inside the phase's
// page_range, it can never fire later than the end of its range. Several checkpoints may share a page
// (pageAdvancer holds the page number between them). The final checkpoint (Endpoint) waits while an arc is
// active, or while an owned arc has its opener flag but has not started yet, but never past
// total_pages + spilloverMax.
export function checkCheckpoint(state, pc) {
  const c = state.active_campaign;
  const phases = state.run_phases; // [intro, ...checkpoints, endpoint] with this run's rolled pages
  const done = new Set(state.event_history.map((h) => h.id));
  const next = phases.find((cp) => !done.has(cp.id));
  if (!next || next.page > state.current_page) return null;
  const isLast = next === phases[phases.length - 1];
  if (isLast && (state.active_arc || hasPendingArcStart(state)) && state.current_page <= c.total_pages + pc.spilloverMax) return null;
  return next;
}

// An owned arc that is committed (its opener flag is set) but whose first chapter has not started.
function hasPendingArcStart(state) {
  return state.active_campaign.arcs.some((arc) => {
    if (!isOwned(arc, state.purchased_arcs)) return false;
    const as = state.arc_states[arc.id] ?? {};
    if (as.completed || as.abandoned || (as.current_chapter ?? 0) > 0) return false;
    if (!arc.gate?.flags?.length) return false; // no flag gate = not committed by an opener
    return resolveFlagGate(arc.gate.flags, state.world_flags) && !isExcluded(arc.exclude, state.world_flags, state.soul_essence);
  });
}

// ── Eligibility ──────────────────────────────────────────────────────────────────────────────────────
const arcOwned = (state, arcId) => {
  const arc = state.active_campaign.arcs.find((a) => a.id === arcId);
  return !!arc && isOwned(arc, state.purchased_arcs);
};

function evaluateGate(gate, state) {
  if (!gate) return true;
  const statsOk = !gate.stats || Object.entries(gate.stats).every(([s, min]) => (state.stats[s] ?? 0) >= min);
  return statsOk && resolveFlagGate(gate.flags, state.world_flags) && resolveSoulGate(gate.soul, state.soul_essence) && resolvePageGate(gate.page, state.current_page);
}

// Tales for the normal roll. Arc openers (arc_id) are NOT here: the opener lane plays them.
export function getEligibleTales(state) {
  return state.active_campaign.tales.filter((t) => {
    if (t.arc_id) return false;
    if (!isOwned(t, state.purchased_tales)) return false;
    if (state.current_event?.id === t.id) return false;
    return evaluateGate(t.gate, state) && !isExcluded(t.exclude, state.world_flags, state.soul_essence);
  });
}

// Opener tales of owned arcs that can play now (the opener lane rolls over these).
export function getEligibleOpeners(state) {
  return state.active_campaign.tales.filter((t) => {
    if (!t.arc_id || !arcOwned(state, t.arc_id)) return false;
    if (!isOwned(t, state.purchased_tales)) return false;
    if (state.current_event?.id === t.id) return false;
    return evaluateGate(t.gate, state) && !isExcluded(t.exclude, state.world_flags, state.soul_essence);
  });
}

function eligibleRandoms(state, pc, ignoreCooldown = false) {
  return state.active_campaign.random_events.filter((e) => {
    const last = state.random_event_cooldowns[e.id];
    const cooled = ignoreCooldown || last == null || state.current_page - last > pc.randomEventCooldown;
    return cooled && evaluateGate(e.gate, state) && !isExcluded(e.exclude, state.world_flags, state.soul_essence);
  });
}

// ── Selection helpers (exported so tools/rules.mjs can test them with a fixed rng) ───────────────────
const pickWeighted = (list, rng = Math.random) => {
  const total = list.reduce((s, e) => s + (e.weight ?? 1), 0);
  let roll = rng() * total;
  for (const e of list) { roll -= e.weight ?? 1; if (roll < 0) return e; }
  return list[list.length - 1];
};

// Rolls one bucket name by share. Empty buckets are dropped and the rest rescaled. If no remaining bucket has
// a share, they are treated as equal. Returns null when every bucket is empty.
export function pickByShare(buckets, shares, rng = Math.random) {
  const names = Object.keys(buckets).filter((n) => buckets[n]?.length);
  if (!names.length) return null;
  const weights = names.map((n) => Math.max(0, shares?.[n] ?? 0));
  let total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) { weights.fill(1); total = names.length; }
  let roll = rng() * total;
  for (let i = 0; i < names.length; i++) { roll -= weights[i]; if (roll < 0) return names[i]; }
  return names[names.length - 1];
}

// Inside a bucket: location events vs generic ones (pc.locationShare % for location), then uniform.
// With several locations eligible, one location is picked first, so entering two villages doesn't double the share.
export function pickScoped(list, pc, rng = Math.random) {
  const loc = list.filter((e) => e.location);
  const gen = list.filter((e) => !e.location);
  const pickLocation = () => {
    const ids = [...new Set(loc.map((e) => e.location))];
    const id = ids[Math.floor(rng() * ids.length)];
    return pickWeighted(loc.filter((e) => e.location === id), rng);
  };
  if (loc.length && gen.length) return rng() * 100 < (pc.locationShare ?? 50) ? pickLocation() : pickWeighted(gen, rng);
  return loc.length ? pickLocation() : pickWeighted(gen, rng);
}

// ── Phase shares ─────────────────────────────────────────────────────────────────────────────────────
// Category shares for the current page: each active phase's shares, weighted (blended within pc.phaseBlend of a
// boundary, see phaseWeights). Past total_pages stays in the last phase.
export function sharesFor(state, pc) {
  const weights = Object.entries(phaseWeights(progressOf(state), state.active_campaign.phases, pc.phaseBlend));
  if (!weights.length) return pc.phaseShares?.default ?? {};
  const out = {};
  weights.forEach(([id, wt]) => {
    Object.entries(pc.phaseShares?.[id] ?? pc.phaseShares?.default ?? {}).forEach(([k, v]) => { out[k] = (out[k] ?? 0) + v * wt; });
  });
  return out;
}

// Discovery events never join the share roll: their lane plays them.
function bucketize(randoms, tales) {
  const b = {};
  randoms.forEach((e) => {
    const cat = categoryOf(e);
    if (cat === EVENT_CATEGORY.DISCOVERY) return;
    (b[cat] ??= []).push(e);
  });
  if (tales?.length) b[TALE_BUCKET] = tales;
  return b;
}

function draw(state, pc, buckets) {
  const name = pickByShare(buckets, sharesFor(state, pc));
  if (!name) return null;
  return name === TALE_BUCKET ? pickWeighted(buckets[name]) : pickScoped(buckets[name], pc);
}

// ── Lanes ────────────────────────────────────────────────────────────────────────────────────────────
// A lane rolls its eligible events with a chance each (0..1). It fires with probability 1 - product(1 - p), then picks
// one event weighted by p. Returns null when it does not fire or the list is empty.
export function rollLane(list, chanceOf, rng = Math.random) {
  if (!list?.length) return null;
  const ps = list.map((e) => Math.min(1, Math.max(0, chanceOf(e))));
  const miss = ps.reduce((m, p) => m * (1 - p), 1);
  if (!(rng() < 1 - miss)) return null;
  const total = ps.reduce((a, b) => a + b, 0);
  let roll = rng() * total;
  for (let i = 0; i < list.length; i++) { roll -= ps[i]; if (roll < 0) return list[i]; }
  return list[list.length - 1];
}

// Discovery: chance = min(cap, base + step * age); age = pages since the event's window opened (gate.page.min, else 2).
export function discoveryChance(e, page, lane) {
  const start = e.gate?.page?.min ?? 2;
  const age = Math.max(0, page - start);
  return Math.min(lane.cap ?? 0.5, (lane.base ?? 0) + (lane.step ?? 0) * age);
}

// An eligible discovery event, or null. Needs lane.gapPages pages since the last discovery was played (read from
// random_event_cooldowns, so no extra saved state). An already-discovered location is excluded by its flags.
export function pickDiscoveryLane(state, pc, rng = Math.random) {
  const lane = pc.discoveryLane;
  if (!lane) return null;
  const discoveries = state.active_campaign.random_events.filter((e) => e.category === EVENT_CATEGORY.DISCOVERY);
  if (!discoveries.length) return null;
  let last = null;
  discoveries.forEach((e) => { const p = state.random_event_cooldowns[e.id]; if (p != null && (last == null || p > last)) last = p; });
  if (last != null && state.current_page - last < (lane.gapPages ?? 0)) return null;
  const due = eligibleRandoms(state, pc).filter((e) => e.category === EVENT_CATEGORY.DISCOVERY);
  return rollLane(due, (e) => discoveryChance(e, state.current_page, lane), rng);
}

// Arc opener: chance starts at lane.base when the opener's window opens (gate.page.min, else 2) and ramps linearly
// to 1 at the end of the window (gate.page.max, else total_pages): a guaranteed deadline.
export function openerChance(t, page, total, lane) {
  const base = lane.base ?? 0;
  const start = t.gate?.page?.min ?? 2;
  const end = t.gate?.page?.max ?? total;
  if (page >= end) return 1;
  const span = Math.max(1, end - start);
  return Math.min(1, base + ((1 - base) * Math.max(0, page - start)) / span);
}

export function pickOpenerLane(state, pc, rng = Math.random) {
  const lane = pc.openerLane;
  if (!lane) return null;
  return rollLane(getEligibleOpeners(state), (t) => openerChance(t, state.current_page, state.active_campaign.total_pages, lane), rng);
}

// Opener first (the player paid for the arc), then discovery.
const laneEvent = (state, pc) => pickOpenerLane(state, pc) ?? pickDiscoveryLane(state, pc);

// A random event only (no tales): the filler used while an arc waits for its next chapter gap.
// A discovery can still come through its lane here.
export function getRandomEventOnly(state, pc, fallback) {
  return pickDiscoveryLane(state, pc)
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc), null))
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), null)) // relax cooldowns before giving up
    ?? fallback.poolEmptyEvent;
}

// ── Arcs ─────────────────────────────────────────────────────────────────────────────────────────────
const chapterAt = (arc, i) => (arc?.chapter_content && i >= 0 && i < arc.chapter_content.length ? arc.chapter_content[i] : null);
const minGap = (arc, i) => arc?.chapter_min_gaps?.[i] ?? 0;

function gapFor(state, pc, arc, ch, arcState) {
  const spill = state.current_page > state.active_campaign.total_pages;
  const required = spill ? pc.spilloverGap : minGap(arc, ch);
  const ref = ch === 0 ? arcState.gate_met_page : arcState.last_chapter_end_page;
  const since = ref != null ? state.current_page - ref : Infinity;
  return { required, since };
}

// Mid-arc: only this arc's next chapter, else a random filler.
function midArc(state, pc, fallback) {
  const arc = state.active_campaign.arcs.find((a) => a.id === state.active_arc);
  const as = state.arc_states[state.active_arc] ?? {};
  const ch = as.current_chapter ?? 0;
  const { required, since } = gapFor(state, pc, arc, ch, as);
  if (since >= Math.max(required, 1)) {
    const next = chapterAt(arc, ch);
    if (next) return { event: next, isStubChapter: !!next.stub, arcId: state.active_arc };
  }
  return { event: getRandomEventOnly(state, pc, fallback) };
}

// New-arc scan. No weights and no page cutoff: once an arc is owned and its opener flag is set, it starts as soon as
// its gap has passed (the Endpoint waits for it, see checkCheckpoint). The first pass over a newly met gate only
// records gate_met_page (a patch), so the gap is counted from when the gate was first met.
function scanArcStarts(state, pc) {
  const eligible = [];
  const patches = [];
  if (state.current_page >= state.arc_global_cooldown_until) {
    for (const arc of state.active_campaign.arcs) {
      if (!isOwned(arc, state.purchased_arcs)) continue;
      const as = state.arc_states[arc.id] ?? {};
      if (as.completed || as.abandoned) continue;
      const ch = as.current_chapter ?? 0;
      if (ch >= arc.chapters) continue;
      const lost = state.arc_cooldowns[arc.id];
      if (lost != null && state.current_page - lost < pc.arcCooldownPages) continue;
      if (ch === 0 && (!evaluateGate(arc.gate, state) || isExcluded(arc.exclude, state.world_flags, state.soul_essence))) continue;
      const { required, since } = gapFor(state, pc, arc, ch, as);
      if (since < required) continue;
      if (ch === 0 && as.gate_met_page == null) { patches.push({ arc_id: arc.id, page: state.current_page }); continue; }
      if (chapterAt(arc, ch)) eligible.push(arc);
    }
  }
  let arc = null;
  let losers = null;
  if (eligible.length) {
    arc = eligible[Math.floor(Math.random() * eligible.length)];
    losers = eligible.length > 1 ? eligible.filter((a) => a !== arc).map((a) => a.id) : null;
  }
  return { arc, losers, patches };
}

function startArc(state, scan) {
  const ch = state.arc_states[scan.arc.id]?.current_chapter ?? 0;
  const event = chapterAt(scan.arc, ch);
  return { event, isStubChapter: !!event.stub, arcId: scan.arc.id, arcLosers: scan.losers, arcGateMetPatches: scan.patches.length ? scan.patches : null };
}

// ── Normal pick ──────────────────────────────────────────────────────────────────────────────────────
const plain = (event, patches) => ({ event, isStubChapter: !!event.stub, arcId: null, arcLosers: null, arcGateMetPatches: patches?.length ? patches : null });

// A tale may join the roll unless this many tales have just played in a row (maxConsecutiveTales).
function pickNormal(state, pc, fallback, patches) {
  const tales = state.pacing.consecutive_tales < pc.maxConsecutiveTales ? getEligibleTales(state) : [];
  const event = draw(state, pc, bucketize(eligibleRandoms(state, pc), tales))
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), tales))
    ?? fallback.poolEmptyEvent;
  return plain(event, patches);
}

// Everything after the checkpoint check, minus the forced-tale floor. (Name kept for existing importers.)
export function getWeightedPoolEvent(state, pc, fallback) {
  if (state.active_arc) return midArc(state, pc, fallback);
  const scan = scanArcStarts(state, pc);
  if (scan.arc) return startArc(state, scan);
  const lane = laneEvent(state, pc);
  if (lane) return plain(lane, scan.patches);
  return pickNormal(state, pc, fallback, scan.patches);
}

export function resolveNextEvent(state, pc, fallback) {
  const cp = checkCheckpoint(state, pc);
  if (cp) return { event: cp };

  if (state.active_arc) return midArc(state, pc, fallback);

  const scan = scanArcStarts(state, pc);
  if (scan.arc) return startArc(state, scan);

  // Lanes: an opener or a discovery that rolled in beats the tale floor and the share roll.
  const lane = laneEvent(state, pc);
  if (lane) return plain(lane, scan.patches);

  // Floor: a long run of random events forces a tale (when one is eligible).
  if (state.pacing.consecutive_random_events >= pc.maxConsecutiveRandom) {
    const tales = getEligibleTales(state);
    if (tales.length) return plain(pickWeighted(tales), scan.patches);
  }
  return pickNormal(state, pc, fallback, scan.patches);
}