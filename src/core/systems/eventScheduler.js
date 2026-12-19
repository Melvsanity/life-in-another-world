// src/core/systems/eventScheduler.js
// Order of decisions (first match wins):
//   1. Checkpoint                     intro / checkpoints / Endpoint, on their rolled pages
//   2. Discovery lane                 undiscovered locations: a chance that ramps up (capped) while their window is open
//   3. Forced-tale floor              after maxConsecutiveRandom random events in a row
//   4. Share roll over buckets        'tale' + one bucket per random category, shares by phase (pc.phaseShares)
//   5. Scope pick inside the bucket   location events vs generic ones (pc.locationShare), then uniform
//   6. Fallback                       relax random-event cooldowns, then poolEmptyEvent
// Pure. Returns { event }.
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
// (pageAdvancer holds the page number between them).
export function checkCheckpoint(state) {
  const phases = state.run_phases; // [intro, ...checkpoints, endpoint] with this run's rolled pages
  const done = new Set(state.event_history.map((h) => h.id));
  const next = phases.find((cp) => !done.has(cp.id));
  if (!next || next.page > state.current_page) return null;
  return next;
}

// ── Eligibility ──────────────────────────────────────────────────────────────────────────────────────
function evaluateGate(gate, state) {
  if (!gate) return true;
  const statsOk = !gate.stats || Object.entries(gate.stats).every(([s, min]) => (state.stats[s] ?? 0) >= min);
  return statsOk && resolveFlagGate(gate.flags, state.world_flags) && resolveSoulGate(gate.soul, state.soul_essence) && resolvePageGate(gate.page, state.current_page);
}

// Tales for the normal roll.
export function getEligibleTales(state) {
  return state.active_campaign.tales.filter((t) => {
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

// A random event only (no tales). A discovery can still come through its lane here.
export function getRandomEventOnly(state, pc, fallback) {
  return pickDiscoveryLane(state, pc)
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc), null))
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), null)) // relax cooldowns before giving up
    ?? fallback.poolEmptyEvent;
}

// ── Normal pick ──────────────────────────────────────────────────────────────────────────────────────
// A tale may join the roll unless this many tales have just played in a row (maxConsecutiveTales).
function pickNormal(state, pc, fallback) {
  const tales = state.pacing.consecutive_tales < pc.maxConsecutiveTales ? getEligibleTales(state) : [];
  const event = draw(state, pc, bucketize(eligibleRandoms(state, pc), tales))
    ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), tales))
    ?? fallback.poolEmptyEvent;
  return { event };
}

// Everything after the checkpoint check, minus the forced-tale floor. (Name kept for existing importers.)
export function getWeightedPoolEvent(state, pc, fallback) {
  const lane = pickDiscoveryLane(state, pc);
  if (lane) return { event: lane };
  return pickNormal(state, pc, fallback);
}

export function resolveNextEvent(state, pc, fallback) {
  const cp = checkCheckpoint(state);
  if (cp) return { event: cp };

  // Lane: a discovery that rolled in beats the tale floor and the share roll.
  const lane = pickDiscoveryLane(state, pc);
  if (lane) return { event: lane };

  // Floor: a long run of random events forces a tale (when one is eligible).
  if (state.pacing.consecutive_random_events >= pc.maxConsecutiveRandom) {
    const tales = getEligibleTales(state);
    if (tales.length) return { event: pickWeighted(tales) };
  }
  return pickNormal(state, pc, fallback);
}