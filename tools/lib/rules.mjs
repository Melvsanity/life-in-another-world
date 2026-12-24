// tools/rules.mjs

import { STORY } from '../../src/core/data/content_registry';
import { createRunState } from '../../src/core/store/runState';
import { INITIAL_LIFETIME } from '../../src/core/systems/helpers/lifetimeHelpers';
import { buildRunPhases, rollPhasePages } from '../../src/core/systems/helpers/phaseHelpers';
import { rollStartingResources } from '../../src/core/systems/helpers/playerGen';
import { advancePage } from '../../src/core/systems/pageAdvancer';
import { advanceEngine } from '../../src/core/systems/gameEngine';
import { processChoice } from '../../src/core/systems/choiceProcessor';
import { onTalePageEnd, rollTaleCooldown, auditChains } from '../../src/core/systems/taleTracker';
import { stampChains } from '../../src/core/systems/helpers/storyExpand';
import {
  checkCheckpoint, getWeightedPoolEvent, getRandomEventOnly, resolveNextEvent, getEligibleTales, pickByShare, pickScoped,
  sharesFor, rollLane, discoveryChance, pickDiscoveryLane,
} from '../../src/core/systems/eventScheduler';
import { phaseWeights } from '../../src/core/systems/helpers/progressHelpers';
import { findBestMatch } from '../../src/core/systems/endingMatcher';
import { PACING_CONFIG, STAT_CHECK_CONFIG, START_RESOURCE_DEFAULTS } from '../../src/core/config/engine_defaults';
import { FALLBACK_CONTENT } from '../../src/content/fallback_content';
import { t } from './harness.mjs';

const introId = STORY.intros[0].id;
const base = {
  ...createRunState(), active_campaign: STORY, difficulty: 1, player_name: 'T', host_name: 'H', gems: 0,
  leaderboard: [], seen_epilogues: [], seen_random_events: [], seen_tales: [],
  lifetime: INITIAL_LIFETIME, playthroughs_completed: 0, gold: 50, soul_essence: 20, purchased_tales: [],
};
// Pages are "answered" by default, as they are when the player reaches Continue.
const ev = (type, id, extra = {}) => ({ id, type, title: id, text: '', choices: [], answered: true, ...extra });
const hist = (id, extra = {}) => ({ id, goto: null, node_id: null, ...extra });
const PC = PACING_CONFIG, FB = FALLBACK_CONTENT;
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;
// A fixed random sequence: returns each value in turn, then repeats the last one.
const seq = (...v) => { let i = 0; return () => v[Math.min(i++, v.length - 1)]; };

// 1. Soul 0 grace page
let s = { ...base, soul_essence: 0, current_page: 10, current_event: ev('random_event', 're_x'), event_history: [hist('re_x')] };
let a = advancePage(s, PC, FB);
t('soul 0 first time -> continue + warning', a.outcome === 'continue' && a.updates.soul_zero_warning === true);
s = { ...s, ...a.updates, current_event: ev('random_event', 're_y'), event_history: [hist('re_x'), hist('re_y')], soul_essence: 0 };
a = advancePage(s, PC, FB);
t('soul still 0 next page -> game_over', a.outcome === 'game_over' && a.updates.game_over.reason === 'soul_depleted' && !!a.updates.current_failure_epilogue);
s = { ...s, soul_essence: 5 };
a = advancePage(s, PC, FB);
t('soul recovered -> warning clears', a.outcome === 'continue' && a.updates.soul_zero_warning === false);

// 2. Endpoint with soul 0 does not game over
const phases = buildRunPhases(STORY, introId, rollPhasePages(STORY));
const endpointPhase = phases[phases.length - 1];
s = { ...base, run_phases: phases, soul_essence: 0, soul_zero_warning: true, current_page: STORY.total_pages,
  event_history: phases.slice(0, -1).map((p) => hist(p.id)) };
const fin = advanceEngine(s, PC, FB);
t('reaching the endpoint page concludes the run, even at soul 0', !!fin.current_epilogue && fin.current_event === null && !fin.game_over);
s = { ...s, ...fin };
t('advance after the ending is a noop', advancePage(s, PC, FB).outcome === 'noop');

// 3. Two checkpoints on the same page
const two = { ...STORY, checkpoints: [
  { id: 'cpA', type: 'main_checkpoint', choices: [] }, { id: 'cpB', type: 'main_checkpoint', choices: [] }, STORY.checkpoints[STORY.checkpoints.length - 1]] };
const twoPhases = buildRunPhases(two, introId, { cpA: 5, cpB: 5, [endpointPhase.id]: 9 });
s = { ...base, active_campaign: two, run_phases: twoPhases, current_page: 5, event_history: [hist(introId)] };
t('first same-page checkpoint is due', checkCheckpoint(s)?.id === 'cpA');
s = { ...s, current_event: ev('main_checkpoint', 'cpA'), event_history: [hist(introId), hist('cpA')] };
a = advancePage(s, PC, FB);
t('page held for second checkpoint', a.updates.current_page === 5);
s = { ...s, ...a.updates };
t('second same-page checkpoint is due', checkCheckpoint(s)?.id === 'cpB');
s = { ...s, current_event: ev('main_checkpoint', 'cpB'), event_history: [...s.event_history, hist('cpB')] };
a = advancePage(s, PC, FB);
t('page advances after last same-page checkpoint', a.updates.current_page === 6);

// 4. The Endpoint fires on its rolled page and nothing holds it back
const late = { ...base, run_phases: phases, current_page: STORY.total_pages, event_history: phases.slice(0, -1).map((p) => hist(p.id)) };
t('endpoint is due on its page', checkCheckpoint(late)?.id === endpointPhase.id);
t('endpoint is not due before its page', checkCheckpoint({ ...late, current_page: endpointPhase.page - 1 }) === null);
t('scheduler returns only { event }', JSON.stringify(Object.keys(resolveNextEvent(late, PC, FB))) === '["event"]');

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
t('engine does nothing after the run ended', advanceEngine({ ...p2, current_epilogue: { id: 'x' } }, PC, FB) === null);

// 6. Node hop stays on the same page
const nodeEv = { id: 'nd_t', type: 'random_event', title: 'n', nodes: [
  { id: 'a', text: 'a', choices: [{ label: 'go', outcome: { goto: 'b' } }] },
  { id: 'b', text: 'b', choices: [{ label: 'end', outcome: {} }] }] };
const hs = { ...base, active_campaign: { ...STORY, random_events: [...STORY.random_events, nodeEv] }, current_page: 10,
  current_event: ev('random_event', 'nd_t', { node_id: 'a' }),
  event_history: [hist('nd_t', { goto: 'b', node_id: 'a' })] };
const h = advancePage(hs, PC, FB);
t('node hop moves to the next node', h.outcome === 'node_hopped' && h.updates.current_event.node_id === 'b');
t('node hop does not change the page', h.updates.current_page === undefined);

// 7. Failure-ending matching and start-resource fallback
t('failure ending without a reason matches', findBestMatch([{ id: 'f', condition: {} }], base, 'soul_depleted')?.id === 'f');
t('failure ending with another reason does not match', findBestMatch([{ id: 'g', condition: { reason: 'other' } }], base, 'soul_depleted') === null);
t('failure ending with the right reason matches', findBestMatch([{ id: 'h', condition: { reason: 'soul_depleted' } }], base, 'soul_depleted')?.id === 'h');
const warn = console.warn; console.warn = () => {};
const rs = rollStartingResources({});
console.warn = warn;
const D = START_RESOURCE_DEFAULTS;
t('missing starting ranges fall back to defaults', rs.gold >= D.gold.min && rs.gold <= D.gold.max && rs.soul >= D.soul.min && rs.soul <= D.soul.max);

// 8. Scheduler: share roll and scope pick (fixed rng)
t('pickByShare drops empty buckets', pickByShare({ danger: [], filler: [1] }, { danger: 100, filler: 1 }, () => 0) === 'filler');
t('pickByShare follows the shares (low roll)', pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.29) === 'a');
t('pickByShare follows the shares (high roll)', pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.31) === 'b');
t('pickByShare with no shares treats buckets as equal', pickByShare({ a: [1], b: [1] }, {}, () => 0.9) === 'b');
t('pickByShare returns null when everything is empty', pickByShare({ a: [], b: [] }, { a: 1, b: 1 }) === null);
const scopeList = [{ id: 'g1' }, { id: 'l1', location: 'x' }];
t('scope pick can choose a location event', pickScoped(scopeList, { locationShare: 60 }, () => 0.5).id === 'l1');
t('scope pick can choose a generic event', pickScoped(scopeList, { locationShare: 60 }, () => 0.9).id === 'g1');
t('a list with only location events returns one', pickScoped([{ id: 'l1', location: 'x' }], { locationShare: 60 }, () => 0.9).id === 'l1');

// 9. Scheduler: categories, tales, fallbacks, forced-tale floor
const camp = (randoms, tales = []) => ({ ...STORY, random_events: randoms, tales });
const rnd = (id, category, extra = {}) => ({ id, type: 'random_event', title: id, category, choices: [{ label: 'ok', outcome: {} }], ...extra });
const tl = (id) => ({ id, type: 'tale', title: id, owned_by_default: true, choices: [{ label: 'ok', outcome: {} }] });
const st = (c, extra = {}) => ({ ...base, run_phases: phases, active_campaign: c, current_page: 10, ...extra });

const mix = st(camp([rnd('d1', 'danger'), rnd('f1', 'filler'), rnd('r1', 'rumor')]));
const seenCats = new Set();
for (let i = 0; i < 300; i++) seenCats.add(getWeightedPoolEvent(mix, PC, FB).event.category);
t('every category with eligible events gets drawn', ['danger', 'filler', 'rumor'].every((c) => seenCats.has(c)));

const nocat = st(camp([{ id: 'u1', type: 'random_event', title: 'u', choices: [{ label: 'ok', outcome: {} }] }]));
t('an event with no category is treated as filler', getWeightedPoolEvent(nocat, PC, FB).event.id === 'u1');

const coolTale = st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { current_page: 52, tale_cooldown_until: 55 });
let sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(coolTale, PC, FB).event.type === 'tale') sawTale = true;
t('no tale while the Tale cooldown runs', !sawTale);
const freeTale = st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { current_page: 55, tale_cooldown_until: 55 });
sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(freeTale, PC, FB).event.type === 'tale') sawTale = true;
t('a tale can appear once the cooldown is over', sawTale);

const cool = st(camp([rnd('c1', 'filler')]), { random_event_cooldowns: { c1: 9 } });
t('a cooled-down pool relaxes cooldowns before giving up', getRandomEventOnly(cool, PC, FB).id === 'c1');
t('a truly empty pool uses poolEmptyEvent', getRandomEventOnly(st(camp([])), PC, FB).id === FB.poolEmptyEvent.id);

// 10. Phase shares and blending
const PH = STORY.phases;
t('phaseWeights: early page', JSON.stringify(phaseWeights(0.1, PH, 0.1)) === '{"early":1}');
t('phaseWeights: late page', JSON.stringify(phaseWeights(0.8, PH, 0.1)) === '{"late":1}');
const halfway = phaseWeights(0.5, PH, 0.1);
t('phaseWeights: the boundary blends both phases evenly', near(halfway.early, 0.5) && near(halfway.late, 0.5));
const nearEdge = phaseWeights(0.49, PH, 0.1);
t('phaseWeights: the blend is gradual', near(nearEdge.early, 0.6) && near(nearEdge.late, 0.4));
t('phaseWeights: blend 0 is a hard edge (boundary is early)', JSON.stringify(phaseWeights(0.5, PH, 0)) === '{"early":1}' && JSON.stringify(phaseWeights(0.51, PH, 0)) === '{"late":1}');
t('phaseWeights: no phases gives no weights', Object.keys(phaseWeights(0.5, null, 0.1)).length === 0);

const sharesAt = (page) => sharesFor(st(camp([]), { current_page: page }), PC);
t('shares inside a phase are that phase\'s shares', near(sharesAt(10).filler, PC.phaseShares.early.filler) && near(sharesAt(75).danger, PC.phaseShares.late.danger));
t('shares on a boundary page are the average of both phases', near(sharesAt(50).filler, (PC.phaseShares.early.filler + PC.phaseShares.late.filler) / 2));
t('danger share is higher late than early', sharesAt(90).danger > sharesAt(10).danger);
t('past total_pages stays in the last phase', near(sharesAt(STORY.total_pages + 12).danger, PC.phaseShares.late.danger));
t('discovery has no share (it has its own lane)', !('discovery' in sharesAt(10)));
const scaled = sharesFor(st({ ...camp([]), total_pages: 200 }, { current_page: 100 }), PC);
t('phases scale with total_pages (page 100 of 200 is the boundary blend, not early)', near(scaled.filler, (PC.phaseShares.early.filler + PC.phaseShares.late.filler) / 2));

// 11. Lanes: rollLane
t('rollLane: an empty list returns null', rollLane([], () => 1, () => 0) === null);
t('rollLane: p = 1 always fires', rollLane([{ id: 'a' }], () => 1, () => 0.999)?.id === 'a');
t('rollLane: p = 0 never fires', rollLane([{ id: 'a' }], () => 0, () => 0) === null);
const two2 = [{ id: 'a', p: 0.2 }, { id: 'b', p: 0.3 }]; // fire chance = 1 - 0.8 * 0.7 = 0.44
t('rollLane: fires below 1 - product(1 - p)', rollLane(two2, (e) => e.p, seq(0.43, 0.1))?.id === 'a');
t('rollLane: does not fire at or above it', rollLane(two2, (e) => e.p, seq(0.45, 0.1)) === null);
t('rollLane: the pick is weighted by p', rollLane(two2, (e) => e.p, seq(0.1, 0.5))?.id === 'b');

// 12. Discovery lane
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

// 13. Tale cooldown
t('cooldown roll: lowest value', rollTaleCooldown({ taleCooldown: { min: 3, max: 5 } }, () => 0) === 3);
t('cooldown roll: highest value', rollTaleCooldown({ taleCooldown: { min: 3, max: 5 } }, () => 0.999) === 5);
t('cooldown roll: min = max is a fixed gap', rollTaleCooldown({ taleCooldown: { min: 4, max: 4 } }, () => 0.5) === 4);
let rollOk = true;
for (let i = 0; i < 300; i++) { const v = rollTaleCooldown({ taleCooldown: { min: 3, max: 5 } }); if (v < 3 || v > 5 || !Number.isInteger(v)) rollOk = false; }
t('cooldown roll: always a whole number inside [min, max]', rollOk);

const PCfix = { ...PC, taleCooldown: { min: 4, max: 4 } };
const taleEnd = st(camp([], [tl('tale_x')]), { current_page: 30, current_event: ev('tale', 'tale_x'), event_history: [hist('tale_x')] });
t('leaving a Tale page starts the cooldown', advancePage(taleEnd, PCfix, FB).updates.tale_cooldown_until === 34);
t('leaving a random-event page does not', advancePage({ ...taleEnd, current_event: ev('random_event', 're_x'), event_history: [hist('re_x')] }, PCfix, FB).updates.tale_cooldown_until === undefined);
const idle = { ...taleEnd, current_event: null };
t('no tale is eligible before the cooldown ends', getEligibleTales({ ...idle, current_page: 33, tale_cooldown_until: 34 }, PC).length === 0);
t('tales are eligible again when it ends (it does not force one)', getEligibleTales({ ...idle, current_page: 34, tale_cooldown_until: 34 }, PC).length === 1);
let neverForced = true;
for (let i = 0; i < 200; i++) if (resolveNextEvent(st(camp([rnd('x1', 'filler')], [tl('tale_x')]), { current_page: 40, tale_cooldown_until: 40 }), PC, FB).event.type !== 'tale') { neverForced = false; break; }
t('after the cooldown a tale is only a candidate: random events still appear', !neverForced);

// 14. Chained tales
const ACTIVE = (p) => ({ status: 'active', started_page: p, last_page: p, ended_page: null });
const DONE = (p) => ({ status: 'done', started_page: 10, last_page: p, ended_page: p });
// chain `cN_1` = entry + (acts - 1) members; each member is gated on the previous act's flag; the last is chain_end
const mkChain = (n, acts = 2) => {
  const out = [tl(`c${n}_1`)];
  out[0] = { ...out[0], gate: { page: { min: 2, max: 90 } }, exclude: { flags: [{ flag: `c${n}_1_done` }] } };
  for (let a = 2; a <= acts; a++) {
    out.push({ ...tl(`c${n}_${a}`), chain_head: `c${n}_1`, gate: { flags: [{ flag: `c${n}_${a - 1}_done` }] },
      exclude: { flags: [{ flag: `c${n}_${a}_done` }] }, ...(a === acts ? { chain_end: true } : {}) });
  }
  return out;
};
const chainCamp = (n, acts = 2) => camp([rnd('f1', 'filler')], stampChains([...Array.from({ length: n }, (_, i) => mkChain(i + 1, acts)).flat(), tl('tale_solo')]));
const cc = (n, acts, extra = {}) => st(chainCamp(n, acts), { current_page: 50, ...extra });
const idsOf = (list) => list.map((x) => x.id);

const stamped = stampChains(mkChain(1, 3));
t('stampChains: the entry is marked', stamped[0].chain_id === 'c1_1' && stamped[0].chain_entry === true);
t('stampChains: members get the chain id and are not entries', stamped[1].chain_id === 'c1_1' && !stamped[1].chain_entry);
t('stampChains: a standalone tale is untouched', stampChains([tl('s')])[0].chain_id === undefined);
const srcT = mkChain(1, 2); stampChains(srcT);
t('stampChains does not mutate its input', srcT[0].chain_id === undefined);

let e0 = idsOf(getEligibleTales(cc(2, 3), PC));
t('standalone tales and chain entries are eligible', e0.includes('tale_solo') && e0.includes('c1_1') && e0.includes('c2_1'));
const pool = (extra) => idsOf(getEligibleTales(cc(2, 3, extra), PC));
t('an excluded standalone tale is not eligible', !pool({ disabled_tales: ['tale_solo'] }).includes('tale_solo'));
t('an excluded chain cannot start', !pool({ disabled_tales: ['c1_1'] }).includes('c1_1'));
t('an excluded chain in progress still continues', pool({ disabled_tales: ['c1_1'], world_flags: ['c1_1_done'], chains: { c1_1: ACTIVE(40) } }).includes('c1_2'));
t('a continuation is not eligible before its chain started, even with its flag', !idsOf(getEligibleTales(cc(2, 3, { world_flags: ['c1_1_done'] }), PC)).includes('c1_2'));
e0 = idsOf(getEligibleTales(cc(2, 3, { world_flags: ['c1_1_done'], chains: { c1_1: ACTIVE(40) }, chain_batch: ['c1_1'] }), PC));
t('an active chain offers its continuation once its gate is met', e0.includes('c1_2'));
t('a started chain cannot start again', !e0.includes('c1_1'));
t('a continuation whose gate is not met is not offered', !idsOf(getEligibleTales(cc(2, 3, { world_flags: [], chains: { c1_1: ACTIVE(40) }, chain_batch: ['c1_1'] }), PC)).includes('c1_2'));
t('a done chain offers no more continuations', !idsOf(getEligibleTales(cc(2, 3, { world_flags: ['c1_1_done'], chains: { c1_1: DONE(45) }, chain_batch: ['c1_1'] }), PC)).includes('c1_2'));
t('a failed chain offers no more continuations', !idsOf(getEligibleTales(cc(2, 3, { world_flags: ['c1_1_done'], chains: { c1_1: { ...ACTIVE(40), status: 'failed' } }, chain_batch: ['c1_1'] }), PC)).includes('c1_2'));
t('a continuation can play during an unrelated cooldown only after it ends', getEligibleTales(cc(2, 3, { world_flags: ['c1_1_done'], chains: { c1_1: ACTIVE(40) }, tale_cooldown_until: 60 }), PC).length === 0);

// Starting, progressing and concluding a chain
const s5 = (extra = {}) => st(chainCamp(6, 2), { current_page: 40, ...extra });
let u = onTalePageEnd(s5(), 'c1_1', PC);
t('an entry starts its chain and joins the batch', u.chains.c1_1.status === 'active' && u.chains.c1_1.started_page === 40 && JSON.stringify(u.chain_batch) === '["c1_1"]');
u = onTalePageEnd(st(chainCamp(1, 3), { current_page: 40, chains: { c1_1: ACTIVE(30) }, chain_batch: ['c1_1'] }), 'c1_2', PC);
t('a middle act keeps the chain active and refreshes last_page', u.chains.c1_1.status === 'active' && u.chains.c1_1.last_page === 40);
u = onTalePageEnd(s5({ chains: { c1_1: ACTIVE(30) }, chain_batch: ['c1_1'] }), 'c1_2', PC);
t('the chain_end event concludes the chain', u.chains.c1_1.status === 'done' && u.chains.c1_1.ended_page === 40);
t('a standalone tale records nothing', Object.keys(onTalePageEnd(s5(), 'tale_solo', PC)).length === 0);
t('a standalone tale never joins the batch', !('chain_batch' in onTalePageEnd(s5(), 'tale_solo', PC)));
t('an unrelated continuation of a chain that is not active records nothing', Object.keys(onTalePageEnd(s5(), 'c1_2', PC)).length === 0);

// Batch: counts chains TRIGGERED; resets only when full and everything in it has concluded
const ids5 = ['c1_1', 'c2_1', 'c3_1', 'c4_1', 'c5_1'];
let bs = s5({ chain_batch: ids5, chains: { c1_1: DONE(20), c2_1: DONE(25), c3_1: ACTIVE(30), c4_1: ACTIVE(32), c5_1: ACTIVE(35) } });
t('batch: a sixth entry is blocked while the batch is full', !idsOf(getEligibleTales(bs, PC)).includes('c6_1'));
bs = { ...bs, ...onTalePageEnd(bs, 'c3_2', PC) };
t('batch: two done and one more just concluded does not reset it', bs.chain_batch.length === 5 && !idsOf(getEligibleTales(bs, PC)).includes('c6_1'));
bs = { ...bs, ...onTalePageEnd(bs, 'c4_2', PC) };
t('batch: it stays full while one chain is still active', bs.chain_batch.length === 5 && !idsOf(getEligibleTales(bs, PC)).includes('c6_1'));
bs = { ...bs, ...onTalePageEnd(bs, 'c5_2', PC) };
t('batch: it resets once all five have concluded', bs.chain_batch.length === 0);
t('batch: a new entry is eligible right after the reset (subject to the cooldown)', idsOf(getEligibleTales(bs, PC)).includes('c6_1'));
t('batch: it is blocked again only by the cooldown, not by the batch', getEligibleTales({ ...bs, tale_cooldown_until: 99 }, PC).length === 0);
u = onTalePageEnd(s5({ chain_batch: ['c1_1'], chains: { c1_1: ACTIVE(30) } }), 'c1_2', PC);
t('batch: below the limit it keeps counting after its chain concludes', u.chains.c1_1.status === 'done' && u.chain_batch.length === 1);
t('batch: the limit is configurable', !idsOf(getEligibleTales(s5({ chain_batch: ['c1_1'], chains: { c1_1: DONE(20) } }), { ...PC, maxChainBatch: 1 })).includes('c2_1')
  && idsOf(getEligibleTales(s5({ chain_batch: ['c1_1'], chains: { c1_1: DONE(20) } }), { ...PC, maxChainBatch: 2 })).includes('c2_1'));

// Equal selection probability: three eligible tale events (one standalone + two continuations) are drawn evenly
const eqState = st(chainCamp(2, 2), { current_page: 50, world_flags: ['c1_1_done', 'c2_1_done'], chains: { c1_1: ACTIVE(40), c2_1: ACTIVE(42) }, chain_batch: ['c1_1', 'c2_1'] });
const only = { ...PC, chainContinuationWeight: 1, phaseShares: { default: { tale: 100 }, early: { tale: 100 }, late: { tale: 100 } } };
const counts = {};
for (let i = 0; i < 3000; i++) { const id = getWeightedPoolEvent({ ...eqState, active_campaign: { ...eqState.active_campaign, random_events: [] } }, only, FB).event.id; counts[id] = (counts[id] ?? 0) + 1; }
t('equal chance: standalone and both chains are drawn evenly', ['tale_solo', 'c1_2', 'c2_2'].every((id) => counts[id] / 3000 > 0.28 && counts[id] / 3000 < 0.39));

let actPicks = 0;
for (let i = 0; i < 1000; i++) if (getWeightedPoolEvent({ ...eqState, active_campaign: { ...eqState.active_campaign, random_events: [] } }, { ...only, chainContinuationWeight: 8 }, FB).event.id !== 'tale_solo') actPicks++;
t('chain acts outweigh a standalone tale', actPicks > 900);

// The run extends until chains conclude
const wait = { ...late, current_page: STORY.total_pages + 25, chains: { c1_1: ACTIVE(60) } };
t('the endpoint waits for an active chain, even far past the baseline page', checkCheckpoint(wait) === null);
t('while it waits the scheduler keeps producing events', resolveNextEvent(wait, PC, FB).event.type !== 'main_endpoint');
t('the endpoint is due once the chain is done', checkCheckpoint({ ...wait, chains: { c1_1: DONE(70) } })?.id === endpointPhase.id);
t('a failed chain does not hold the endpoint', checkCheckpoint({ ...wait, chains: { c1_1: { ...ACTIVE(60), status: 'failed' } } })?.id === endpointPhase.id);
t('a chain that never started does not hold the endpoint', checkCheckpoint({ ...wait, chains: {} })?.id === endpointPhase.id);
t('a checkpoint before the endpoint is not held by chains', checkCheckpoint({ ...base, run_phases: phases, current_page: 60, chains: { c1_1: ACTIVE(50) }, event_history: [hist(introId)] })?.id === phases[1].id);
t('soul depletion still ends a run that has an open chain', advancePage({ ...base, soul_essence: 0, soul_zero_warning: true, current_page: 130, chains: { c1_1: ACTIVE(60) },
  current_event: ev('random_event', 're_x'), event_history: [hist('re_x')] }, PC, FB).outcome === 'game_over');

// Runtime safeguard: a broken chain is closed and reported, never silently dropped
const quiet = (fn) => { const orig = console.error; const calls = []; console.error = (...a) => calls.push(a.join(' ')); try { return [fn(), calls]; } finally { console.error = orig; } };
const broken = st(chainCamp(1, 3), { current_page: 60, chains: { c1_1: ACTIVE(30) }, chain_batch: ['c1_1'], world_flags: ['c1_1_done', 'c1_2_done', 'c1_3_done'], event_history: [hist('c1_1'), hist('c1_2')] });
const au = auditChains(broken, PC);
t('audit: a chain with nothing left to play is failed with a reason', au.patch?.chains.c1_1.status === 'failed' && au.patch.chains.c1_1.fail_reason === 'no_remaining_events' && au.errors.length === 1);
t('audit: the error names the chain', au.errors[0].includes("'c1_1'"));
t('audit: a healthy chain is left alone', auditChains(st(chainCamp(1, 3), { current_page: 60, chains: { c1_1: ACTIVE(55) }, world_flags: ['c1_1_done'], event_history: [hist('c1_1')] }), PC).patch === null);
// blocked = no remaining event has its gate met (here act 2 needs c1_1_done, which is never set)
const blocked = (page, since) => st(chainCamp(1, 3), { current_page: page, chains: { c1_1: { ...ACTIVE(10), ...(since != null ? { blocked_since: since } : {}) } }, world_flags: [], event_history: [hist('c1_1')] });
t('audit: the first page a chain is blocked is only recorded', (() => { const p = auditChains(blocked(40), PC).patch; return p.chains.c1_1.status === 'active' && p.chains.c1_1.blocked_since === 40; })());
t('audit: blocked for longer than the limit is failed', auditChains(blocked(10 + PC.chainStallPages + 1, 10), PC).patch?.chains.c1_1.fail_reason === 'blocked');
t('audit: blocked up to the limit is still waiting', auditChains(blocked(10 + PC.chainStallPages, 10), PC).patch === null);
t('audit: a chain that is only waiting for the roll is never closed, however long it takes', (() => {
  const ready = st(chainCamp(1, 3), { current_page: 400, chains: { c1_1: ACTIVE(10) }, world_flags: ['c1_1_done'], event_history: [hist('c1_1')] });
  return auditChains(ready, PC).patch === null;
})());
t('audit: becoming ready again clears the blocked mark', (() => {
  const back = st(chainCamp(1, 3), { current_page: 60, chains: { c1_1: { ...ACTIVE(10), blocked_since: 50 } }, world_flags: ['c1_1_done'], event_history: [hist('c1_1')] });
  return auditChains(back, PC).patch.chains.c1_1.blocked_since === null;
})());
t('audit: a window that has not opened yet is not a block', (() => {
  const camp2 = chainCamp(1, 3); camp2.tales = camp2.tales.map((x) => (x.id === 'c1_2' ? { ...x, gate: { ...x.gate, page: { min: 80 } } } : x));
  const early = st(camp2, { current_page: 60, chains: { c1_1: { ...ACTIVE(10), blocked_since: 5 } }, world_flags: [], event_history: [hist('c1_1')] });
  return auditChains(early, PC).patch?.chains.c1_1.status !== 'failed';
})());
t('audit: a failed chain frees a full batch once everything in it concluded', (() => {
  const full = st(chainCamp(1, 3), { current_page: 60, chains: { c1_1: ACTIVE(30) }, chain_batch: ['c1_1', 'x2', 'x3', 'x4', 'x5'], world_flags: ['c1_1_done', 'c1_2_done', 'c1_3_done'], event_history: [hist('c1_1'), hist('c1_2')] });
  const stateWithDone = { ...full, chains: { ...full.chains, x2: DONE(20), x3: DONE(20), x4: DONE(20), x5: DONE(20) } };
  return auditChains(stateWithDone, PC).patch.chain_batch.length === 0;
})());
const [eng, errs] = quiet(() => advanceEngine({ ...late, chains: { c1_1: ACTIVE(10) } }, PC, FB));
t('engine: closes a broken chain, reports it, and the run can conclude', eng.chains.c1_1.status === 'failed' && errs.length === 1 && eng.current_event === null && !!eng.current_epilogue);

// 15. Soul drain by difficulty (expected numbers follow SOUL_DRAIN: update them when you tune it)
const drained = (extra = {}, type = 'random_event') => advancePage({
  ...base, current_page: 11, current_event: ev(type, 'dr_x'), event_history: [hist('dr_x')], ...extra,
}, PC, FB).updates;

t('drain: Easy has none', drained().soul_essence === 20);
t('drain: Normal has none', drained({ difficulty: 2 }).soul_essence === 20);
t('drain: Hard charges on page 11', drained({ difficulty: 3 }).soul_essence === 19);
t('drain: Hard skips page 10', drained({ difficulty: 3, current_page: 10 }).soul_essence === 20);
t('drain: Extreme costs 1', drained({ difficulty: 4 }).soul_essence === 19);
t('drain: Impossible costs 2', drained({ difficulty: 5 }).soul_essence === 18);
t('drain: no checkpoint toll', drained({ difficulty: 3 }, 'main_checkpoint').soul_essence === 19);
t('drain: the run difficulty wins over the setting', drained({ difficulty: 1, run_difficulty: 3 }).soul_essence === 19);
t('drain: draining to 0 sets the warning', drained({ difficulty: 4, soul_essence: 1 }).soul_zero_warning === true);