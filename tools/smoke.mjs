// tools/smoke.mjs
// Headless engine smoke test.
// === HOW TO RUN ===
// npx esbuild tools/smoke.mjs --bundle --platform=node --format=esm --outfile=tools/.out/smoke.mjs; node tools/.out/smoke.mjs
// === WHAT IT DOES ===
// 1. Loads the story and engine defaults.
// 2. Runs a series of random runs through the story, answering choices randomly.
// 3. Checks that the engine never soft-locks, and that all phases appear in order and within their page ranges.
// 4. Prints a summary of the runs, including early deaths (which are used to tune starting Soul),
//    the random-event category mix (overall and per phase), how often the pool ran empty, how far the chained
//    rookie tale got, how often (and on which page) each discovery event played, the run length (a run extends past
//    the baseline page while a chained Tale is active), chain statistics, and the average end-of-run level / Soul /
//    gold (to calibrate rewards and the level curve).
// 5. Chain invariants: the batch never exceeds its limit, no chain starts after the entry limit, no chain fails at
//    runtime, no run ends with an active chain, and Tales are never closer together than the cooldown minimum.

import { STORY } from '../src/core/data/content_registry';
import { INITIAL_RUN_STATE, createRunState } from '../src/core/store/runState';
import { rollStats, rollStartingResources } from '../src/core/systems/helpers/playerGen';
import { pickIntro, rollPhasePages, buildRunPhases } from '../src/core/systems/helpers/phaseHelpers';
import { INITIAL_LIFETIME } from '../src/core/systems/helpers/lifetimeHelpers';
import { progressOf } from '../src/core/systems/helpers/progressHelpers';
import { stampChains } from '../src/core/systems/helpers/storyExpand';
import { advanceEngine } from '../src/core/systems/gameEngine';
import { processChoice } from '../src/core/systems/choiceProcessor';
import { advancePage } from '../src/core/systems/pageAdvancer';
import { PACING_CONFIG, STAT_CHECK_CONFIG } from '../src/core/config/engine_defaults';
import { FALLBACK_CONTENT } from '../src/content/fallback_content';
import { canAfford } from '../src/core/systems/helpers/eventHelpers';

const RUNS = 300;
const EARLY_PAGE = 5; // a game over on or before this page counts as an early death
const TEMPLATE_BEFORE = JSON.stringify(INITIAL_RUN_STATE); // must be identical after all runs
const CATEGORY_OF = new Map(STORY.random_events.map((e) => [e.id, e.category ?? 'uncategorized']));
const DISCOVERY_IDS = STORY.random_events.filter((e) => e.category === 'discovery').map((e) => e.id);
const ROOKIE_ACTS = ['tale_rookie_1', 'tale_rookie_2', 'tale_rookie_3'];
// Stress chains (tools only): extra three-act chains on top of the real content, so the batch limit, the Tale cooldown and the
// run extension are exercised even while the real content has few chains. Entries end by the entry limit, like real ones must.
// How many to add: SYNTH_CHAINS=0 measures the real content alone (PowerShell: $env:SYNTH_CHAINS=0; node tools/.out/smoke.mjs).
const SYNTH_CHAINS = Number(process.env.SYNTH_CHAINS ?? 8);
const ENTRY_LIMIT_PAGE = Math.floor(STORY.total_pages * PACING_CONFIG.chainEntryLimit);
const flagChoice = (flag) => [{ label: 'Go on', outcome: { text: 'ok', unlocks: { flags: [{ flag }] } } }];
const synthChain = (n) => {
  const act = (a, extra) => ({ type: 'tale', icon: '📖', owned_by_default: true, id: `x_chain${n}_${a}`, title: `Chain ${n} act ${a}`, text: 't', ...extra });
  return [
    act(1, { gate: { page: { min: 2, max: ENTRY_LIMIT_PAGE } }, exclude: { flags: [{ flag: `x${n}_1` }] }, choices: flagChoice(`x${n}_1`) }),
    act(2, { chain_head: `x_chain${n}_1`, gate: { flags: [{ flag: `x${n}_1` }] }, exclude: { flags: [{ flag: `x${n}_2` }] }, choices: flagChoice(`x${n}_2`) }),
    act(3, { chain_head: `x_chain${n}_1`, chain_end: true, gate: { flags: [{ flag: `x${n}_2` }] }, exclude: { flags: [{ flag: `x${n}_3` }] }, choices: flagChoice(`x${n}_3`) }),
  ];
};
const STORY_RUN = { ...STORY, tales: stampChains([...STORY.tales, ...Array.from({ length: SYNTH_CHAINS }, (_, i) => synthChain(i + 1)).flat()]) };
const checkChains = (s) => {
  if (s.chain_batch.length > PACING_CONFIG.maxChainBatch) throw new Error(`chain batch ${s.chain_batch.length} exceeded its limit ${PACING_CONFIG.maxChainBatch}`);
  Object.entries(s.chains).forEach(([id, c]) => {
    if (c.status === 'failed') throw new Error(`chain '${id}' failed at runtime: ${c.fail_reason}`);
    if (c.started_page > ENTRY_LIMIT_PAGE) throw new Error(`chain '${id}' started on page ${c.started_page}, after the entry limit (${ENTRY_LIMIT_PAGE})`);
  });
};
// Phase names in story order (by start), and the phase a page falls in (no blending: just the nominal phase).
const PHASE_ORDER = Object.entries(STORY.phases ?? {}).sort((a, b) => a[1][0] - b[1][0]);
const phaseOf = (state) => {
  const p = progressOf(state);
  let name = PHASE_ORDER[0]?.[0] ?? 'all';
  PHASE_ORDER.forEach(([id, win], i) => { if (i === 0 || p > win[0]) name = id; });
  return name;
};

function run() {
  const intro = pickIntro(STORY);
  const pages = rollPhasePages(STORY);
  const start = rollStartingResources(STORY); // { gold, soul }
  let s = {
    ...createRunState(), active_campaign: STORY_RUN, stats: rollStats(), gold: start.gold, soul_essence: start.soul,
    intro_id: intro.id, phase_pages: pages, run_phases: buildRunPhases(STORY, intro.id, pages),
    difficulty: 1, player_name: 'T', gems: 0,
    // Only HEAD ids are ever purchased: the rookie chain's later acts unlock through tale_rookie_1.
    purchased_tales: ['tale_midnight_customer', 'tale_rookie_1'],
    seen_random_events: [], seen_tales: [], seen_epilogues: [], leaderboard: [], lifetime: INITIAL_LIFETIME, playthroughs_completed: 0,
  };
  const apply = (u) => { s = { ...s, ...u }; };
  const types = {};
  const cats = {}; // random-event categories actually played ('pool_empty' = the fallback event)
  const catsByPhase = {}; // phase -> category -> count
  const seenAt = {}; // page each phase (intro/checkpoint/endpoint) actually appeared on
  const discAt = {}; // page each discovery event first played on
  const talePages = []; // page of every Tale event (first node), to check the cooldown

  for (let guard = 0; guard < 1000; guard++) {
    if (s.pending_stat_points > 0) apply({ stats: { ...s.stats, str: s.stats.str + s.pending_stat_points }, pending_stat_points: 0 });
    if (!s.current_event) {
      const u = advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT);
      if (!u) throw new Error('engine returned nothing');
      apply(u);
      checkChains(s);
    }
    const ev = s.current_event;
    if (ev.type.startsWith('main_') && !(ev.id in seenAt)) seenAt[ev.id] = s.current_page;
    types[ev.type] = (types[ev.type] ?? 0) + 1;
    const firstNode = ev.node_id == null || ev.node_id === 'start';
    if (ev.type === 'tale' && firstNode) talePages.push(s.current_page);
    if (ev.type === 'random_event' && firstNode) {
      // count once per event: node hops keep the same id, so only the first node (or a flat event) counts
      const key = ev.id === FALLBACK_CONTENT.poolEmptyEvent.id ? 'pool_empty' : (CATEGORY_OF.get(ev.id) ?? 'unknown');
      cats[key] = (cats[key] ?? 0) + 1;
      const ph = phaseOf(s);
      ((catsByPhase[ph] ??= {})[key] = (catsByPhase[ph][key] ?? 0) + 1);
      if (key === 'discovery' && !(ev.id in discAt)) discAt[ev.id] = s.current_page;
    }

    const ok = ev.choices.map((c, i) => [c, i]).filter(([c]) => canAfford(c.cost, s.gold, s.soul_essence));
    if (!ok.length) throw new Error(`soft-lock on ${ev.id}/${ev.node_id} (start gold ${start.gold}, soul ${start.soul})`);
    const [, idx] = ok[Math.floor(Math.random() * ok.length)];
    const r = processChoice(s, idx, STAT_CHECK_CONFIG, 'off', 10);
    if (!r) throw new Error('processChoice null');
    apply({ ...r.updates, event_history: [...s.event_history, r.historyEntry], current_page_history: [...s.current_page_history, r.historyEntry] });
    if (s.gold < 0 || s.soul_essence < 0 || Number.isNaN(s.soul_essence)) throw new Error('bad economy value');
    if (processChoice(s, idx, STAT_CHECK_CONFIG, 'off', 10) !== null) throw new Error(`double answer accepted on ${ev.id}/${ev.node_id}`);

    const pageBefore = s.current_page;
    const a = advancePage(s, PACING_CONFIG, FALLBACK_CONTENT);
    apply(a.updates);
    checkChains(s);
    if (s.current_page - pageBefore > 1) throw new Error(`page jumped ${pageBefore} -> ${s.current_page} after ${ev.id}`);
    if (a.outcome !== 'game_over') {
      const again = advancePage(s, PACING_CONFIG, FALLBACK_CONTENT);
      if (again.outcome !== 'noop') throw new Error(`double advance accepted after ${ev.id} (${a.outcome} -> ${again.outcome})`);
    }
    if (a.outcome === 'ending' && Object.values(s.chains).some((c) => c.status === 'active')) throw new Error('the run ended while a chain was still active');
    if (a.outcome === 'ending' || a.outcome === 'game_over') {
      if (advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT) !== null) throw new Error('engine scheduled an event after the run ended');
      return {
        outcome: a.outcome, page: s.current_page, ending: s.current_epilogue?.id ?? s.current_failure_epilogue?.id, types, cats, catsByPhase,
        history: s.event_history.map((h) => h.id),
        start, seenAt, discAt, talePages, chains: s.chains, intro: intro.id, pages, score: s.run_score, gems: s.current_run_gems_earned,
        end: { level: s.level, soul: s.soul_essence, gold: s.gold },
      };
    }
  }
  throw new Error('did not finish');
}

const tally = {};
const introCount = {};
const catTotals = {};
const phaseTotals = {}; // phase -> category -> count
const rookie = { act1: 0, act2: 0, act3: 0 };
const discPages = {}; // discovery id -> pages it first played on (one per run that met it)
const finalPages = [], startedPer = [], donePer = [], entryPages = [];
let minTaleGap = Infinity, extended = 0;
let maxPage = 0, dupCheckpoint = 0, earlyDeaths = 0, rangeViolations = 0, pageMismatch = 0, taleTotal = 0;
const startRange = { goldMin: Infinity, goldMax: -Infinity, soulMin: Infinity, soulMax: -Infinity };
const earlyDeathStarts = [];
const scores = [], gemsPerRun = [];
const endLevel = [], endSoul = [], endGold = []; // finished runs only (an ending, not a game over)

for (let i = 0; i < RUNS; i++) {
  const r = run();
  tally[r.outcome + ':' + r.ending] = (tally[r.outcome + ':' + r.ending] ?? 0) + 1;
  maxPage = Math.max(maxPage, r.page);
  introCount[r.intro] = (introCount[r.intro] ?? 0) + 1;
  scores.push(r.score); gemsPerRun.push(r.gems);
  if (r.outcome === 'ending') { finalPages.push(r.page); if (r.page > STORY.total_pages) extended++; }
  const chainList = Object.values(r.chains);
  startedPer.push(chainList.length); donePer.push(chainList.filter((c) => c.status === 'done').length);
  chainList.forEach((c) => entryPages.push(c.started_page));
  for (let k = 1; k < r.talePages.length; k++) minTaleGap = Math.min(minTaleGap, r.talePages[k] - r.talePages[k - 1]);
  if (r.outcome === 'ending') { endLevel.push(r.end.level); endSoul.push(r.end.soul); endGold.push(r.end.gold); }

  for (const [k, v] of Object.entries(r.cats)) catTotals[k] = (catTotals[k] ?? 0) + v;
  for (const [ph, m] of Object.entries(r.catsByPhase)) for (const [k, v] of Object.entries(m)) ((phaseTotals[ph] ??= {})[k] = (phaseTotals[ph][k] ?? 0) + v);
  Object.entries(r.discAt).forEach(([id, pg]) => { (discPages[id] ??= []).push(pg); });
  taleTotal += r.types.tale ?? 0;
  ROOKIE_ACTS.forEach((id, n) => { if (r.history.includes(id)) rookie[`act${n + 1}`]++; });

  const phaseIds = [r.intro, ...STORY.checkpoints.map((c) => c.id)];
  const done = r.history.filter((h) => phaseIds.includes(h));
  if (new Set(done).size !== done.length && r.history.filter((h) => h === 'endpoint').length > 1) dupCheckpoint++;
  if (r.outcome === 'ending' && !r.history.includes('endpoint')) throw new Error('ending without endpoint');

  // Every phase must appear on its rolled page, inside its range (a game over may end the run before later phases).
  if (r.seenAt[r.intro] !== 1) rangeViolations++;
  for (const cp of STORY.checkpoints) {
    const at = r.seenAt[cp.id];
    if (at == null) { if (r.outcome === 'ending') rangeViolations++; continue; }
    if (cp.type !== 'main_endpoint' && (at < cp.page_range.min || at > cp.page_range.max)) rangeViolations++;
    // Every phase appears on its rolled page, except the Endpoint, which may be LATER (it waits for open chains) but never earlier.
    if (cp.type === 'main_endpoint' ? at < r.pages[cp.id] : at !== r.pages[cp.id]) pageMismatch++;
  }

  // Starting resource spread (rolls must stay inside the configured ranges)
  startRange.goldMin = Math.min(startRange.goldMin, r.start.gold);
  startRange.goldMax = Math.max(startRange.goldMax, r.start.gold);
  startRange.soulMin = Math.min(startRange.soulMin, r.start.soul);
  startRange.soulMax = Math.max(startRange.soulMax, r.start.soul);

  // Early deaths: the number to watch when tuning the starting Soul floor
  if (r.outcome === 'game_over' && r.page <= EARLY_PAGE) { earlyDeaths++; earlyDeathStarts.push(r.start); }
}

const avg = (a) => (a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : null);
const randomPlayed = Object.values(catTotals).reduce((x, y) => x + y, 0);
const pct = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : 0);
// For each id: % of the runs that played it, and the average / earliest / latest page it first played on.
const laneReport = (ids, pagesById, runs) => Object.fromEntries(ids.map((id) => {
  const pg = pagesById[id] ?? [];
  return [id, { runs_pct: pct(pg.length, runs), avg_page: avg(pg), first: pg.length ? Math.min(...pg) : null, last: pg.length ? Math.max(...pg) : null }];
}));
// Per phase: each category's share of that phase's random events, in %, plus the pool_empty %.
const phaseMix = Object.fromEntries(Object.entries(phaseTotals).map(([ph, m]) => {
  const total = Object.values(m).reduce((x, y) => x + y, 0);
  return [ph, Object.fromEntries(Object.entries(m).map(([k, v]) => [k, pct(v, total)]))];
}));
console.log('results', tally);
console.log({ introCount, rangeViolations, pageMismatch, maxPage });
console.log({ earlyDeaths, earlyDeathRate: earlyDeaths / RUNS, earlyPageCutoff: EARLY_PAGE });
console.log('random events played by category', catTotals, '| pool_empty %:', pct(catTotals.pool_empty ?? 0, randomPlayed), '| uncategorized %:', pct(catTotals.uncategorized ?? 0, randomPlayed));
console.log('category mix by phase (% of that phase\'s random events)', phaseMix);
console.log('discovery events (all runs)', laneReport(DISCOVERY_IDS, discPages, RUNS));
console.log('run length (finished runs)', { avg: avg(finalPages), max: finalPages.length ? Math.max(...finalPages) : null, past_baseline_pct: pct(extended, finalPages.length), baseline: STORY.total_pages });
console.log('chains per run (incl. stress chains)', { started_avg: avg(startedPer), done_avg: avg(donePer), entry_pages: { first: entryPages.length ? Math.min(...entryPages) : null, last: entryPages.length ? Math.max(...entryPages) : null }, entry_limit_page: ENTRY_LIMIT_PAGE });
console.log('closest two Tales (pages)', minTaleGap, '| cooldown', PACING_CONFIG.taleCooldown);
console.log('tales per run', Math.round((taleTotal / RUNS) * 10) / 10, '| rookie chain reached (runs)', rookie);
console.log('end of run (finished runs): average level / Soul / gold', { level: avg(endLevel), soul: avg(endSoul), gold: avg(endGold) }, '| max Soul', endSoul.length ? Math.max(...endSoul) : null);
console.log('score', { avg: avg(scores), min: Math.min(...scores), max: Math.max(...scores) }, 'gems/run', { avg: avg(gemsPerRun), max: Math.max(...gemsPerRun) });
console.log('rolled start range', startRange, 'configured', { gold: STORY.starting_gold, soul: STORY.starting_soul });
if (earlyDeathStarts.length) console.log('early death starts', earlyDeathStarts.slice(0, 10));
if (JSON.stringify(INITIAL_RUN_STATE) !== TEMPLATE_BEFORE) throw new Error('INITIAL_RUN_STATE was mutated during the runs');
if (rangeViolations) throw new Error('phase appeared outside its range');
if (pageMismatch) throw new Error(`${pageMismatch} phases appeared on a different page than they rolled`);
if (minTaleGap < PACING_CONFIG.taleCooldown.min) throw new Error(`two Tales were ${minTaleGap} pages apart (cooldown minimum ${PACING_CONFIG.taleCooldown.min})`);
if (startRange.soulMin < STORY.starting_soul.min || startRange.goldMax > STORY.starting_gold.max) throw new Error('start roll outside range');