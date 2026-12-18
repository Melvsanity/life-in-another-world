// tools/rules.mjs
// Targeted rule tests. Run like smoke.mjs.
// === HOW TO RUN ===
// npx esbuild tools/rules.mjs --bundle --platform=node --format=esm --outfile=tools/.out/rules.mjs; node tools/.out/rules.mjs
// === WHAT IT DOES ===
// 1. Loads the story and engine defaults.
// 2. Runs a series of tests on the rules (clamps, roll ranges, scheduler selection, phase shares, lanes, etc).
// 3. Prints PASS/FAIL for each test, and exits with code 0 if all passed, 1 if any failed.
import { STORY } from '../src/core/data/content_registry';
import { createRunState } from '../src/core/store/runState';
import { INITIAL_LIFETIME } from '../src/core/systems/helpers/lifetimeHelpers';
import { buildRunPhases, rollPhasePages } from '../src/core/systems/helpers/phaseHelpers';
import { rollStartingResources } from '../src/core/systems/helpers/playerGen';
import { advancePage } from '../src/core/systems/pageAdvancer';
import { advanceEngine } from '../src/core/systems/gameEngine';
import { processChoice } from '../src/core/systems/choiceProcessor';
import {
  checkCheckpoint, getWeightedPoolEvent, getRandomEventOnly, resolveNextEvent, pickByShare, pickScoped,
  sharesFor, rollLane, discoveryChance, pickDiscoveryLane, openerChance, pickOpenerLane, getEligibleTales, getEligibleOpeners,
} from '../src/core/systems/eventScheduler';
import { phaseWeights } from '../src/core/systems/helpers/progressHelpers';
import { findBestMatch } from '../src/core/systems/endingMatcher';
import { PACING_CONFIG, STAT_CHECK_CONFIG, START_RESOURCE_DEFAULTS } from '../src/core/config/engine_defaults';
import { FALLBACK_CONTENT } from '../src/content/fallback_content';

const introId = STORY.intros[0].id;
const base = {
  ...createRunState(), active_campaign: STORY, difficulty: 1, player_name: 'T', host_name: 'H', gems: 0,
  leaderboard: [], seen_endings: [], seen_random_events: [], seen_tales: [], cg_collection: { unlocked: [], seen_this_run: [] },
  lifetime: INITIAL_LIFETIME, playthroughs_completed: 0, gold: 50, soul_essence: 20, purchased_arcs: [], purchased_tales: [],
};
// Pages are "answered" by default, as they are when the player reaches Continue.
const ev = (type, id, extra = {}) => ({ id, type, title: id, text: '', choices: [], answered: true, ...extra });
const hist = (id, extra = {}) => ({ id, goto: null, node_id: null, ...extra });
const PC = PACING_CONFIG, FB = FALLBACK_CONTENT;
let fails = 0;
const t = (name, cond) => { console.log(cond ? 'PASS' : 'FAIL', name); if (!cond) fails++; };
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;
// A fixed random sequence: returns each value in turn, then repeats the last one.
const seq = (...v) => { let i = 0; return () => v[Math.min(i++, v.length - 1)]; };

// 1. Soul 0 grace page
let s = { ...base, soul_essence: 0, current_page: 10, current_event: ev('random_event', 're_x'), event_history: [hist('re_x')] };
let a = advancePage(s, PC, FB);
t('soul 0 first time -> continue + warning', a.outcome === 'continue' && a.updates.soul_zero_warning === true);
s = { ...s, ...a.updates, current_event: ev('random_event', 're_y'), event_history: [hist('re_x'), hist('re_y')], soul_essence: 0 };
a = advancePage(s, PC, FB);
t('soul still 0 next page -> game_over', a.outcome === 'game_over' && a.updates.game_over.reason === 'soul_depleted' && !!a.updates.current_failure_ending);
s = { ...s, soul_essence: 5 };
a = advancePage(s, PC, FB);
t('soul recovered -> warning clears', a.outcome === 'continue' && a.updates.soul_zero_warning === false);

// 2. Endpoint with soul 0 does not game over
const phases = buildRunPhases(STORY, introId, rollPhasePages(STORY));
const endpointPhase = phases[phases.length - 1];
s = { ...base, run_phases: phases, soul_essence: 0, soul_zero_warning: true, current_page: STORY.total_pages,
  current_event: ev(endpointPhase.type, endpointPhase.id), event_history: phases.map((p) => hist(p.id)) };
a = advancePage(s, PC, FB);
t('endpoint at soul 0 -> ending, not game over', a.outcome === 'ending' && !!a.updates.current_ending);
s = { ...s, ...a.updates };
t('advance after the ending is a noop', advancePage(s, PC, FB).outcome === 'noop');

// 3. Two checkpoints on the same page
const two = { ...STORY, checkpoints: [
  { id: 'cpA', type: 'main_checkpoint', choices: [] }, { id: 'cpB', type: 'main_checkpoint', choices: [] }, STORY.checkpoints[STORY.checkpoints.length - 1]] };
const twoPhases = buildRunPhases(two, introId, { cpA: 5, cpB: 5, [endpointPhase.id]: 9 });
s = { ...base, active_campaign: two, run_phases: twoPhases, current_page: 5, event_history: [hist(introId)] };
t('first same-page checkpoint is due', checkCheckpoint(s, PC)?.id === 'cpA');
s = { ...s, current_event: ev('main_checkpoint', 'cpA'), event_history: [hist(introId), hist('cpA')] };
a = advancePage(s, PC, FB);
t('page held for second checkpoint', a.updates.current_page === 5);
s = { ...s, ...a.updates };
t('second same-page checkpoint is due', checkCheckpoint(s, PC)?.id === 'cpB');
s = { ...s, current_event: ev('main_checkpoint', 'cpB'), event_history: [...s.event_history, hist('cpB')] };
a = advancePage(s, PC, FB);
t('page advances after last same-page checkpoint', a.updates.current_page === 6);

// 4. Spillover: endpoint waits for an active arc, but not past the cap
const late = { ...base, run_phases: phases, active_arc: 'landlord', current_page: STORY.total_pages, event_history: phases.slice(0, -1).map((p) => hist(p.id)) };
t('control: endpoint is due with no arc', checkCheckpoint({ ...late, active_arc: null }, PC)?.id === endpointPhase.id);
t('endpoint defers while arc active', checkCheckpoint(late, PC) === null);
t('endpoint fires past spillover cap', checkCheckpoint({ ...late, current_page: STORY.total_pages + PC.spilloverMax + 1 }, PC)?.id === endpointPhase.id);

// 5. One answer per page, one advance per answer
const choiceEv = ev('random_event', 're_t', { answered: false, choices: [{ label: 'Pay and gain', cost: { gold: 5 }, outcome: { gold_delta: 10, text: 'ok' } }] });
let p = { ...base, current_page: 10, current_event: choiceEv };
t('unanswered page cannot advance', advancePage(p, PC, FB).outcome === 'noop');
const r1 = processChoice(p, 0, STAT_CHECK_CONFIG, 'off', 10) ?? { updates: {}, historyEntry: {} };
p = { ...p, ...r1.updates, event_history: [...p.event_history, r1.historyEntry], current_page_history: [r1.historyEntry] };
t('choice applied once (gold 50 - 5 + 10)', p.gold === 55 && p.current_event.answered === true);
t('second answer on the same page is rejected', processChoice(p, 0, STAT_CHECK_CONFIG, 'off', 10) === null);
t('engine does nothing while a page is showing', advanceEngine(p, PC, FB) === null);
const adv = advancePage(p, PC, FB);
const p2 = { ...p, ...adv.updates };
t('advance moves exactly one page', adv.outcome === 'continue' && p2.current_page === 11);
t('second advance is a noop', advancePage(p2, PC, FB).outcome === 'noop');
t('engine does nothing after the run ended', advanceEngine({ ...p2, current_ending: { id: 'x' } }, PC, FB) === null);

// 6. Node hop keeps arc info
const nodeEv = { id: 'nd_t', type: 'random_event', title: 'n', nodes: [
  { id: 'a', text: 'a', choices: [{ label: 'go', outcome: { goto: 'b' } }] },
  { id: 'b', text: 'b', choices: [{ label: 'end', outcome: {} }] }] };
const hs = { ...base, active_campaign: { ...STORY, random_events: [...STORY.random_events, nodeEv] }, current_page: 10,
  current_event: ev('random_event', 'nd_t', { node_id: 'a', arc_id: 'landlord', chapter: 0, auto_chapter_complete: false }),
  event_history: [hist('nd_t', { goto: 'b', node_id: 'a' })] };
const h = advancePage(hs, PC, FB);
t('node hop keeps arc info', h.outcome === 'node_hopped' && h.updates.current_event.arc_id === 'landlord' && h.updates.current_event.node_id === 'b');

// 7. Failure-ending matching and start-resource fallback
t('failure ending without a reason matches', findBestMatch([{ id: 'f', condition: {} }], base, 'soul_depleted')?.id === 'f');
t('failure ending with another reason does not match', findBestMatch([{ id: 'g', condition: { reason: 'other' } }], base, 'soul_depleted') === null);
t('failure ending with the right reason matches', findBestMatch([{ id: 'h', condition: { reason: 'soul_depleted' } }], base, 'soul_depleted')?.id === 'h');
const warn = console.warn; console.warn = () => {};
const rs = rollStartingResources({});
console.warn = warn;
const D = START_RESOURCE_DEFAULTS;
t('missing starting ranges fall back to defaults', rs.gold >= D.gold.min && rs.gold <= D.gold.max && rs.soul >= D.soul.min && rs.soul <= D.soul.max);

// 8. Arc chain: owned arc + flag -> gate_met_page recorded, then chapter 1 after the gap
const arcBase = { ...base, run_phases: phases, purchased_arcs: ['landlord'], world_flags: ['met_landlord_arc'],
  current_page: 30, event_history: [hist(introId)] };
const first = getWeightedPoolEvent(arcBase, PC, FB);
t('arc gate met: first pass records gate_met_page', first.arcGateMetPatches?.[0]?.arc_id === 'landlord');
const waited = { ...arcBase, current_page: 33, arc_states: { landlord: { gate_met_page: 30 } } };
const second = getWeightedPoolEvent(waited, PC, FB);
t('arc chapter 1 appears after the 3-page gap', second.event?.id === 'landlord_ch1' && second.arcId === 'landlord');
const early = { ...arcBase, current_page: 31, arc_states: { landlord: { gate_met_page: 30 } } };
t('arc chapter 1 does not appear before the gap', getWeightedPoolEvent(early, PC, FB).event?.id !== 'landlord_ch1');

// 9. Scheduler: arcs are deterministic and the Endpoint waits for them
const lateStart = { ...arcBase, current_page: 96, arc_states: { landlord: { gate_met_page: 90 } } };
t('arc starts late in the run (no page cutoff)', getWeightedPoolEvent(lateStart, PC, FB).event?.id === 'landlord_ch1');
const pendingBase = { ...late, active_arc: null, purchased_arcs: ['landlord'], world_flags: ['met_landlord_arc'], arc_states: {} };
t('endpoint waits for a flagged arc that has not started', checkCheckpoint(pendingBase, PC) === null);
t('endpoint is due once that arc is completed', checkCheckpoint({ ...pendingBase, arc_states: { landlord: { completed: true } } }, PC)?.id === endpointPhase.id);
t('endpoint is due if that arc is not owned', checkCheckpoint({ ...pendingBase, purchased_arcs: [] }, PC)?.id === endpointPhase.id);
t('the flagged-arc wait still has the spillover cap', checkCheckpoint({ ...pendingBase, current_page: STORY.total_pages + PC.spilloverMax + 1 }, PC)?.id === endpointPhase.id);

// 10. Scheduler: share roll and scope pick (fixed rng)
t('pickByShare drops empty buckets', pickByShare({ danger: [], filler: [1] }, { danger: 100, filler: 1 }, () => 0) === 'filler');
t('pickByShare follows the shares (low roll)', pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.29) === 'a');
t('pickByShare follows the shares (high roll)', pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.31) === 'b');
t('pickByShare with no shares treats buckets as equal', pickByShare({ a: [1], b: [1] }, {}, () => 0.9) === 'b');
t('pickByShare returns null when everything is empty', pickByShare({ a: [], b: [] }, { a: 1, b: 1 }) === null);
const scopeList = [{ id: 'g1' }, { id: 'l1', location: 'x' }];
t('scope pick can choose a location event', pickScoped(scopeList, { locationShare: 60 }, () => 0.5).id === 'l1');
t('scope pick can choose a generic event', pickScoped(scopeList, { locationShare: 60 }, () => 0.9).id === 'g1');
t('a list with only location events returns one', pickScoped([{ id: 'l1', location: 'x' }], { locationShare: 60 }, () => 0.9).id === 'l1');

// 11. Scheduler: categories, tales, fallbacks, mid-arc, forced-tale floor
const camp = (randoms, tales = []) => ({ ...STORY, random_events: randoms, tales, arcs: [] });
const rnd = (id, category, extra = {}) => ({ id, type: 'random_event', title: id, category, choices: [{ label: 'ok', outcome: {} }], ...extra });
const tl = (id) => ({ id, type: 'tale', title: id, owned_by_default: true, choices: [{ label: 'ok', outcome: {} }] });
const st = (c, extra = {}) => ({ ...base, run_phases: phases, active_campaign: c, current_page: 10, ...extra });

const mix = st(camp([rnd('d1', 'danger'), rnd('f1', 'filler'), rnd('r1', 'rumor')]));
const seenCats = new Set();
for (let i = 0; i < 300; i++) seenCats.add(getWeightedPoolEvent(mix, PC, FB).event.category);
t('every category with eligible events gets drawn', ['danger', 'filler', 'rumor'].every((c) => seenCats.has(c)));

const nocat = st(camp([{ id: 'u1', type: 'random_event', title: 'u', choices: [{ label: 'ok', outcome: {} }] }]));
t('an event with no category is treated as filler', getWeightedPoolEvent(nocat, PC, FB).event.id === 'u1');

const afterTale = st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { pacing: { consecutive_random_events: 0, consecutive_tales: 1 } });
let sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(afterTale, PC, FB).event.type === 'tale') sawTale = true;
t('no tale right after a tale', !sawTale);
const freeTale = st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { pacing: { consecutive_random_events: 0, consecutive_tales: 0 } });
sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(freeTale, PC, FB).event.type === 'tale') sawTale = true;
t('a tale can appear when the last page was not a tale', sawTale);

const cool = st(camp([rnd('c1', 'filler')]), { random_event_cooldowns: { c1: 9 } });
t('a cooled-down pool relaxes cooldowns before giving up', getRandomEventOnly(cool, PC, FB).id === 'c1');
t('a truly empty pool uses poolEmptyEvent', getRandomEventOnly(st(camp([])), PC, FB).id === FB.poolEmptyEvent.id);

const forced = st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { pacing: { consecutive_random_events: PC.maxConsecutiveRandom, consecutive_tales: 0 }, event_history: [hist(introId)] });
t('the forced tale has the same result shape as other picks', (() => { const r = resolveNextEvent(forced, PC, FB); return r.arcId === null && r.isStubChapter === false; })());

const mid = { ...base, run_phases: phases, purchased_arcs: ['landlord'], active_arc: 'landlord', current_page: 11,
  arc_states: { landlord: { current_chapter: 1, last_chapter_end_page: 10 } }, active_campaign: { ...STORY, tales: [tl('tale_x')] } };
let leaked = false;
for (let i = 0; i < 100; i++) { const e2 = getWeightedPoolEvent(mid, PC, FB).event; if (e2.type === 'tale' || e2.id === 'landlord_ch2') leaked = true; }
t('mid-arc gap gives filler only (no tale, no early chapter)', !leaked);
const ready = getWeightedPoolEvent({ ...mid, current_page: 16 }, PC, FB);
t('mid-arc chapter fires once its gap has passed', ready.event?.id === 'landlord_ch2' && ready.arcId === 'landlord');

// 12. Phase shares and blending
const PH = STORY.phases;
t('phaseWeights: early page', JSON.stringify(phaseWeights(0.1, PH, 0.1)) === '{"early":1}');
t('phaseWeights: mid page', JSON.stringify(phaseWeights(0.45, PH, 0.1)) === '{"mid":1}');
t('phaseWeights: late page', JSON.stringify(phaseWeights(0.8, PH, 0.1)) === '{"late":1}');
const halfway = phaseWeights(0.3, PH, 0.1);
t('phaseWeights: the boundary blends both phases evenly', near(halfway.early, 0.5) && near(halfway.mid, 0.5));
const nearEdge = phaseWeights(0.29, PH, 0.1);
t('phaseWeights: the blend is gradual', near(nearEdge.early, 0.6) && near(nearEdge.mid, 0.4));
t('phaseWeights: blend 0 is a hard edge', JSON.stringify(phaseWeights(0.3, PH, 0)) === '{"mid":1}');
t('phaseWeights: no phases gives no weights', Object.keys(phaseWeights(0.5, null, 0.1)).length === 0);

const sharesAt = (page) => sharesFor(st(camp([]), { current_page: page }), PC);
t('shares inside a phase are that phase\'s shares', near(sharesAt(10).filler, PC.phaseShares.early.filler) && near(sharesAt(45).danger, PC.phaseShares.mid.danger));
t('shares on a boundary page are the average of both phases', near(sharesAt(30).filler, (PC.phaseShares.early.filler + PC.phaseShares.mid.filler) / 2));
t('danger share is higher late than early', sharesAt(90).danger > sharesAt(10).danger);
t('past total_pages stays in the last phase', near(sharesAt(STORY.total_pages + 12).danger, PC.phaseShares.late.danger));
t('discovery has no share (it has its own lane)', !('discovery' in sharesAt(10)));
const scaled = sharesFor(st({ ...camp([]), total_pages: 200 }, { current_page: 60 }), PC);
t('phases scale with total_pages (page 60 of 200 is a boundary-blend, not early)', near(scaled.filler, (PC.phaseShares.early.filler + PC.phaseShares.mid.filler) / 2));

// 13. Lanes: rollLane
t('rollLane: an empty list returns null', rollLane([], () => 1, () => 0) === null);
t('rollLane: p = 1 always fires', rollLane([{ id: 'a' }], () => 1, () => 0.999)?.id === 'a');
t('rollLane: p = 0 never fires', rollLane([{ id: 'a' }], () => 0, () => 0) === null);
const two2 = [{ id: 'a', p: 0.2 }, { id: 'b', p: 0.3 }]; // fire chance = 1 - 0.8 * 0.7 = 0.44
t('rollLane: fires below 1 - product(1 - p)', rollLane(two2, (e) => e.p, seq(0.43, 0.1))?.id === 'a');
t('rollLane: does not fire at or above it', rollLane(two2, (e) => e.p, seq(0.45, 0.1)) === null);
t('rollLane: the pick is weighted by p', rollLane(two2, (e) => e.p, seq(0.1, 0.5))?.id === 'b');

// 14. Discovery lane
const disc = (id, extra = {}) => rnd(id, 'discovery', { gate: { page: { min: 2, max: 60 } }, ...extra });
const L = PC.discoveryLane;
t('discovery chance starts at base when its window opens', near(discoveryChance(disc('d'), 2, L), L.base));
t('discovery chance grows by step each page', near(discoveryChance(disc('d'), 12, L), L.base + L.step * 10));
t('discovery chance is capped', near(discoveryChance(disc('d'), 1000, L), L.cap));
t('discovery chance counts from the window start, not page 1', near(discoveryChance({ gate: { page: { min: 40 } } }, 40, L), L.base));

const dOne = st(camp([disc('d1')]), { current_page: 10 });
t('discovery lane fires on a low roll', pickDiscoveryLane(dOne, PC, () => 0)?.id === 'd1');
t('discovery lane misses on a high roll', pickDiscoveryLane(dOne, PC, () => 0.99) === null);
t('a discovered location is excluded', pickDiscoveryLane(st(camp([disc('d1', { exclude: { flags: [{ flag: 'x' }] } })]), { current_page: 10, world_flags: ['x'] }), PC, () => 0) === null);
t('outside its window it is not eligible', pickDiscoveryLane(st(camp([disc('d1', { gate: { page: { min: 40, max: 60 } } })]), { current_page: 10 }), PC, () => 0) === null);

const twoDisc = camp([disc('d1'), disc('d2')]);
t('a second discovery waits for the gap', pickDiscoveryLane(st(twoDisc, { current_page: 10, random_event_cooldowns: { d1: 8 } }), PC, () => 0) === null);
t('the next discovery comes once the gap has passed', pickDiscoveryLane(st(twoDisc, { current_page: 14, random_event_cooldowns: { d1: 8 } }), PC, () => 0)?.id === 'd2');

const PC0 = { ...PC, discoveryLane: { base: 0, step: 0, cap: 0.5, gapPages: 5 } };
const onlyShare = st(camp([disc('d1'), rnd('f1', 'filler')]), { current_page: 10 });
let leakedDisc = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(onlyShare, PC0, FB).event.id === 'd1') leakedDisc = true;
t('discovery never joins the share roll', !leakedDisc);
let gotDisc = false;
for (let i = 0; i < 400; i++) if (getWeightedPoolEvent(st(camp([disc('d1'), rnd('f1', 'filler')]), { current_page: 40 }), PC, FB).event.id === 'd1') gotDisc = true;
t('discovery appears through its lane', gotDisc);

// 15. Arc opener lane
const opener = { id: 'op1', type: 'arc', title: 'op', arc_id: 'arcx', owned_by_default: true, gate: { page: { min: 10, max: 20 } },
  exclude: { flags: [{ flag: 'f_arcx' }] }, choices: [{ label: 'ok', outcome: {} }] };
const arcX = { id: 'arcx', owned_by_default: false, chapters: 1, gate: { flags: [{ flag: 'f_arcx' }] }, chapter_content: [] };
const withOpener = (randoms = []) => ({ ...camp(randoms, [opener]), arcs: [arcX] });
const oc = (extra = {}) => st(withOpener(), { current_page: 15, purchased_arcs: ['arcx'], ...extra });
const OL = PC.openerLane;
t('opener chance starts at base when its window opens', near(openerChance(opener, 10, 100, OL), OL.base));
t('opener chance ramps linearly', near(openerChance(opener, 15, 100, OL), OL.base + (1 - OL.base) * 0.5));
t('opener chance is 1 at the end of its window', openerChance(opener, 20, 100, OL) === 1);
t('an opener with no window ramps over the whole run', near(openerChance({}, 51, 100, OL), OL.base + (1 - OL.base) * (49 / 98)) && openerChance({}, 100, 100, OL) === 1);
t('opener lane is guaranteed at the end of the window', pickOpenerLane(oc({ current_page: 20 }), PC, () => 0.999)?.id === 'op1');
t('opener lane does nothing before its window opens', pickOpenerLane(oc({ current_page: 9 }), PC, () => 0) === null);
t('opener lane does nothing for an arc that is not owned', pickOpenerLane(oc({ current_page: 20, purchased_arcs: [] }), PC, () => 0) === null);
t('opener lane does nothing once the opener flag is set', pickOpenerLane(oc({ current_page: 20, world_flags: ['f_arcx'] }), PC, () => 0) === null);
t('opener lane misses on a high roll before the deadline', pickOpenerLane(oc({ current_page: 12 }), PC, () => 0.99) === null);
t('openers are not in the normal tale pool', !getEligibleTales(oc()).some((x) => x.id === 'op1') && getEligibleOpeners(oc()).some((x) => x.id === 'op1'));
const atDeadline = st(withOpener([rnd('f1', 'filler')]), { current_page: 20, purchased_arcs: ['arcx'] });
let missedOpener = false;
for (let i = 0; i < 100; i++) if (getWeightedPoolEvent(atDeadline, PC, FB).event.id !== 'op1') missedOpener = true;
t('the scheduler plays the opener at its deadline every time', !missedOpener);

console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);