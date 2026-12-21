// tools/engine.mjs: rule tests, then headless stress runs (real content, then with synthetic tales).
// npx esbuild tools/engine.mjs --bundle --platform=node --format=esm --outfile=tools/.out/engine.mjs; node tools/.out/engine.mjs
// Options (env): RUNS=300, SYNTH_CHAINS=8, SYNTH_TALES=20, DIFFICULTY=1, VERBOSE=1
import { results } from './lib/harness.mjs';
import './lib/rules.mjs';
import './lib/scale.mjs';
import './lib/expand.mjs';
import { STORY } from '../src/core/data/content_registry';
import { INITIAL_RUN_STATE, createRunState } from '../src/core/store/runState';
import { rollStats, rollStartingResources } from '../src/core/systems/helpers/playerGen';
import { pickIntro, rollPhasePages, buildRunPhases } from '../src/core/systems/helpers/phaseHelpers';
import { INITIAL_LIFETIME } from '../src/core/systems/helpers/lifetimeHelpers';
import { progressOf } from '../src/core/systems/helpers/progressHelpers';
import { stampChains } from '../src/core/systems/helpers/storyExpand';
import { canAfford } from '../src/core/systems/helpers/eventHelpers';
import { advanceEngine } from '../src/core/systems/gameEngine';
import { processChoice } from '../src/core/systems/choiceProcessor';
import { advancePage } from '../src/core/systems/pageAdvancer';
import { PACING_CONFIG, STAT_CHECK_CONFIG, STAT_LIMITS } from '../src/core/config/engine_defaults';
import { FALLBACK_CONTENT } from '../src/content/fallback_content';

const env = (k, d) => Number(process.env[k] ?? d);
// Experiment knobs: they affect only the stress runs and this process, never your game files.
const CHAIN_WEIGHT = env('CHAIN_WEIGHT', 0); // weight for acts 2+ (0 = as authored)
PACING_CONFIG.maxChainBatch = env('MAX_CHAINS', PACING_CONFIG.maxChainBatch);
PACING_CONFIG.chainContinuationWeight = env('CHAIN_CONTINUATION_WEIGHT', PACING_CONFIG.chainContinuationWeight);
const RUNS = env('RUNS', 300);
const DIFFICULTY = env('DIFFICULTY', 1);
const LENGTH_MARKS = [120, 150]; // target run length
const EARLY_PAGE = 5;
const ENTRY_LIMIT = Math.floor(STORY.total_pages * PACING_CONFIG.chainEntryLimit);
const TEMPLATE = JSON.stringify(INITIAL_RUN_STATE);
const CATEGORY = new Map(STORY.random_events.map((e) => [e.id, e.category ?? 'uncategorized']));
const PHASES = Object.entries(STORY.phases).sort((a, b) => a[1][0] - b[1][0]);

// ── Synthetic tales ──
const synthEvent = (id, flag, extra = {}) => ({
  type: 'tale', owned_by_default: true, id, title: id, text: 't',
  exclude: { flags: [{ flag }] },
  choices: [{ label: 'Go on', outcome: { text: 'ok', unlocks: { flags: [{ flag }] } } }],
  ...extra,
});
const synthChain = (n) => {
  const acts = n % 4 === 0 ? 4 : 3; // every fourth chain has 4 acts
  return Array.from({ length: acts }, (_, i) => synthEvent(`x_c${n}_${i + 1}`, `x_c${n}_${i + 1}_done`, {
    ...(i === 0 ? { gate: { page: { min: 2, max: ENTRY_LIMIT } } } : { chain_head: `x_c${n}_1`, gate: { flags: [{ flag: `x_c${n}_${i}_done` }] } }),
    ...(i === acts - 1 ? { chain_end: true } : {}),
  }));
};
const withSynth = (chains, solos) => ({
  ...STORY,
  tales: stampChains([
    ...STORY.tales,
    ...Array.from({ length: chains }, (_, i) => synthChain(i + 1)).flat(),
    ...Array.from({ length: solos }, (_, i) => synthEvent(`x_s${i + 1}`, `x_s${i + 1}_done`)),
  ]).map((x) => (CHAIN_WEIGHT && x.chain_id && !x.chain_entry ? { ...x, weight: CHAIN_WEIGHT } : x)),
});

// ── One run ──
const must = (cond, msg) => { if (!cond) throw new Error(msg); };
const phaseOf = (s) => PHASES.reduce((name, [id, win], i) => (i === 0 || progressOf(s) > win[0] ? id : name), '');
const checkChains = (s) => {
  must(s.chain_batch.length <= PACING_CONFIG.maxChainBatch, 'chain batch exceeded its limit');
  Object.entries(s.chains).forEach(([id, c]) => {
    must(c.status !== 'failed', `chain '${id}' failed: ${c.fail_reason}`);
    must(c.started_page <= ENTRY_LIMIT, `chain '${id}' started after the entry limit`);
  });
};

function run(story) {
  const intro = pickIntro(STORY);
  const pages = rollPhasePages(STORY);
  const start = rollStartingResources(STORY);
  [['gold', STORY.starting_gold], ['soul', STORY.starting_soul]].forEach(([k, r]) =>
    must(start[k] >= (r.min ?? r) && start[k] <= (r.max ?? r), `starting ${k} ${start[k]} is outside its range`));
  let s = {
    ...createRunState(), active_campaign: story, stats: rollStats(), gold: start.gold, soul_essence: start.soul,
    intro_id: intro.id, phase_pages: pages, run_phases: buildRunPhases(STORY, intro.id, pages),
    difficulty: DIFFICULTY, player_name: 'T', gems: 0,
    purchased_tales: story.tales.filter((x) => !x.chain_head).map((x) => x.id), // everything owned
    seen_random_events: [], seen_tales: [], seen_epilogues: [], leaderboard: [], lifetime: INITIAL_LIFETIME, playthroughs_completed: 0,
  };
  const apply = (u) => { s = { ...s, ...u }; };
  const log = { random: [], tales: [], seenAt: {}, lowSoul: s.soul_essence };

  const finish = (won) => {
    must(advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT) === null, 'event scheduled after the run ended');
    if (won) {
      must(!Object.values(s.chains).some((c) => c.status === 'active'), 'run ended with an active chain');
      log.seenAt[STORY.checkpoints[STORY.checkpoints.length - 1].id] = s.current_page;
    }
    must(log.seenAt[intro.id] === 1, 'intro was not on page 1');
    STORY.checkpoints.forEach((cp) => {
      const at = log.seenAt[cp.id];
      if (at == null) return must(!won, `${cp.id} never appeared`);
      const end = cp.type === 'main_endpoint';
      must(end ? at >= pages[cp.id] : at === pages[cp.id], `${cp.id} on page ${at}, rolled ${pages[cp.id]}`);
      must(end || (at >= cp.page_range.min && at <= cp.page_range.max), `${cp.id} outside its page_range`);
    });
    for (let k = 1; k < log.tales.length; k++) must(log.tales[k].page - log.tales[k - 1].page >= PACING_CONFIG.taleCooldown.min, 'two tales inside the cooldown');
    return { ...log, won, page: s.current_page, chains: s.chains, level: s.level, soul: s.soul_essence, gold: s.gold,
      score: s.run_score, gems: s.current_run_gems_earned, ending: s.current_epilogue?.id ?? s.current_failure_epilogue?.id };
  };

  for (let guard = 0; guard < 2000; guard++) {
    while (s.pending_stat_points > 0) {
      const open = Object.keys(s.stats).filter((k) => s.stats[k] < STAT_LIMITS.max);
      if (!open.length) { apply({ pending_stat_points: 0 }); break; }
      const k = open[Math.floor(Math.random() * open.length)];
      apply({ stats: { ...s.stats, [k]: s.stats[k] + 1 }, pending_stat_points: s.pending_stat_points - 1 });
    }
    if (!s.current_event) {
      const u = advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT);
      must(u, 'engine returned nothing');
      apply(u);
      checkChains(s);
      if (s.current_epilogue) return finish(true);
    }
    const ev = s.current_event;
    if (ev.node_id == null || ev.node_id === 'start') {
      if (ev.type.startsWith('main_')) log.seenAt[ev.id] ??= s.current_page;
      if (ev.type === 'tale') log.tales.push({ id: ev.id, page: s.current_page });
      if (ev.type === 'random_event') {
        const cat = ev.id === FALLBACK_CONTENT.poolEmptyEvent.id ? 'pool_empty' : CATEGORY.get(ev.id) ?? 'unknown';
        log.random.push({ id: ev.id, cat, phase: phaseOf(s), page: s.current_page });
      }
    }

    const ok = ev.choices.map((c, i) => [c, i]).filter(([c]) => canAfford(c.cost, s.gold, s.soul_essence));
    must(ok.length, `soft-lock on ${ev.id}/${ev.node_id}`);
    const idx = ok[Math.floor(Math.random() * ok.length)][1];
    const r = processChoice(s, idx, STAT_CHECK_CONFIG, 'off', 10);
    must(r, `processChoice returned null on ${ev.id}`);
    apply({ ...r.updates, event_history: [...s.event_history, r.historyEntry] });
    must(s.gold >= 0 && s.soul_essence >= 0 && !Number.isNaN(s.gold + s.soul_essence), `bad economy value after ${ev.id}`);
    must(processChoice(s, idx, STAT_CHECK_CONFIG, 'off', 10) === null, `double answer accepted on ${ev.id}`);
    log.lowSoul = Math.min(log.lowSoul, s.soul_essence);

    const before = s.current_page;
    const a = advancePage(s, PACING_CONFIG, FALLBACK_CONTENT);
    apply(a.updates);
    checkChains(s);
    must(s.current_page - before <= 1, `page jumped after ${ev.id}`);
    if (a.outcome !== 'game_over') must(advancePage(s, PACING_CONFIG, FALLBACK_CONTENT).outcome === 'noop', `double advance after ${ev.id}`);
    if (a.outcome !== 'ending' && a.outcome !== 'game_over') continue;

    must(advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT) === null, 'event scheduled after the run ended');
    const won = a.outcome === 'ending';
    if (won) {
      must(!Object.values(s.chains).some((c) => c.status === 'active'), 'run ended with an active chain');
      must(s.event_history.some((h) => h.id === 'endpoint'), 'ending without the endpoint');
    }
    must(log.seenAt[intro.id] === 1, 'intro was not on page 1');
    STORY.checkpoints.forEach((cp) => {
      const at = log.seenAt[cp.id];
      if (at == null) return must(!won, `${cp.id} never appeared`);
      const end = cp.type === 'main_endpoint';
      must(end ? at >= pages[cp.id] : at === pages[cp.id], `${cp.id} on page ${at}, rolled ${pages[cp.id]}`);
      must(end || (at >= cp.page_range.min && at <= cp.page_range.max), `${cp.id} outside its page_range`);
    });
    for (let k = 1; k < log.tales.length; k++) must(log.tales[k].page - log.tales[k - 1].page >= PACING_CONFIG.taleCooldown.min, 'two tales inside the cooldown');

    return { ...log, won, page: s.current_page, chains: s.chains, level: s.level, soul: s.soul_essence, gold: s.gold,
      score: s.run_score, gems: s.current_run_gems_earned, ending: s.current_epilogue?.id ?? s.current_failure_epilogue?.id };
  }
  throw new Error('run did not finish');
}

// ── Report ──
const round = (n) => Math.round(n * 10) / 10;
const pct = (n, d) => (d ? round((n / d) * 100) : 0);
const spread = (a) => {
  if (!a.length) return { avg: '-', p10: '-', p50: '-', p90: '-', max: '-' };
  const x = [...a].sort((m, n) => m - n);
  const q = (f) => x[Math.floor(f * (x.length - 1))];
  return { avg: round(x.reduce((m, n) => m + n, 0) / x.length), p10: q(0.1), p50: q(0.5), p90: q(0.9), max: x[x.length - 1] };
};
const count = (list) => list.reduce((m, k) => ((m[k] = (m[k] ?? 0) + 1), m), {});

function scenario(label, story) {
  const runs = [], crashes = [];
  for (let i = 0; i < RUNS; i++) {
    try { runs.push(run(story)); } catch (err) { crashes.push(err.message); }
  }
  console.log(`\n════ ${label}: ${runs.length}/${RUNS} runs OK, difficulty ${DIFFICULTY} ════`);
  Object.entries(count(crashes)).slice(0, 8).forEach(([m, n]) => console.log(`FAIL x${n}: ${m}`));
  if (!runs.length) return crashes.length;

  const won = runs.filter((r) => r.won);
  const lost = runs.filter((r) => !r.won);
  console.log('Outcomes (%)', Object.fromEntries(Object.entries(count(runs.map((r) => r.ending))).map(([k, n]) => [k, pct(n, runs.length)])));
  console.log(`Game overs ${pct(lost.length, runs.length)}% | on or before page ${EARLY_PAGE}: ${lost.filter((r) => r.page <= EARLY_PAGE).length}`);
  console.log(`Run length (finished): past ${STORY.total_pages}: ${pct(won.filter((r) => r.page > STORY.total_pages).length, won.length)}% | `
    + LENGTH_MARKS.map((m) => `past ${m}: ${pct(won.filter((r) => r.page > m).length, won.length)}%`).join(' | '));

  const chains = runs.flatMap((r) => Object.values(r.chains));
  console.table({
    'run length': spread(won.map((r) => r.page)),
    'tale pages per run': spread(runs.map((r) => r.tales.length)),
    'chains per run': spread(runs.map((r) => Object.keys(r.chains).length)),
    'pages to finish a chain': spread(chains.filter((c) => c.status === 'done').map((c) => c.ended_page - c.started_page)),
    'end level': spread(won.map((r) => r.level)),
    'end Soul': spread(won.map((r) => r.soul)),
    'lowest Soul': spread(runs.map((r) => r.lowSoul)),
    'end gold': spread(won.map((r) => r.gold)),
    score: spread(runs.map((r) => r.score)),
    gems: spread(runs.map((r) => r.gems)),
  });

  const randoms = runs.flatMap((r) => r.random);
  const mix = {};
  PHASES.forEach(([ph]) => {
    const list = randoms.filter((e) => e.phase === ph);
    mix[ph] = Object.fromEntries(Object.entries(count(list.map((e) => e.cat))).map(([k, n]) => [k, pct(n, list.length)]));
  });
  console.log('Random category mix by phase (%)');
  console.table(mix);
  console.log(`Pool empty: ${pct(randoms.filter((e) => e.cat === 'pool_empty').length, randoms.length)}%`);

  const repeats = runs.map((r) => Math.max(0, ...Object.values(count(r.random.map((e) => e.id)))));
  console.log('Most plays of one random event in a run', spread(repeats));

  // Real content only: how often each tale and discovery is actually met.
  const reach = {};
  const ids = [...STORY.tales.map((x) => x.id), ...STORY.random_events.filter((e) => e.category === 'discovery').map((e) => e.id)];
  ids.forEach((id) => {
    const firsts = runs.map((r) => [...r.tales, ...r.random].find((e) => e.id === id)?.page).filter((p) => p != null);
    reach[id] = { 'runs %': pct(firsts.length, runs.length), 'avg page': spread(firsts).avg };
  });
  console.log('Tale and discovery reach');
  console.table(reach);
  return crashes.length;
}

console.log(`\nRULE TESTS: ${results.passed} passed, ${results.failed.length} failed`);
const chainsN = env('SYNTH_CHAINS', 8), solosN = env('SYNTH_TALES', 20);
const crashed = scenario('REAL CONTENT', withSynth(0, 0))
  + scenario(`STRESS (+${chainsN} chains, +${solosN} standalone tales)`, withSynth(chainsN, solosN));
const mutated = JSON.stringify(INITIAL_RUN_STATE) !== TEMPLATE;
if (mutated) console.log('FAIL: INITIAL_RUN_STATE was mutated');
process.exit(results.failed.length || crashed || mutated ? 1 : 0);