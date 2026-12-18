// tools/scale.mjs
// Tests for progression scaling of tiered rewards (progressHelpers, rewardFormulas, processChoice).
// === HOW TO RUN ===
// npx esbuild tools/scale.mjs --bundle --platform=node --format=esm --outfile=tools/.out/scale.mjs; node tools/.out/scale.mjs
import { STORY } from '../src/core/data/content_registry';
import { createRunState } from '../src/core/store/runState';
import { INITIAL_LIFETIME } from '../src/core/systems/helpers/lifetimeHelpers';
import { progressOf, phaseWeights } from '../src/core/systems/helpers/progressHelpers';
import { getRewardMultiplier, scaleReward } from '../src/core/systems/formulas/rewardFormulas';
import { processChoice } from '../src/core/systems/choiceProcessor';
import { findGlobalScalingIssues } from '../src/core/systems/helpers/storyValidation';
import { PACING_CONFIG, STAT_CHECK_CONFIG, REWARD_SCALE } from '../src/core/config/engine_defaults';

let fails = 0;
const t = (name, cond) => { console.log(cond ? 'PASS' : 'FAIL', name); if (!cond) fails++; };
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

const base = {
  ...createRunState(), active_campaign: STORY, difficulty: 1, player_name: 'T', host_name: 'H', gems: 0,
  leaderboard: [], seen_endings: [], seen_random_events: [], seen_tales: [], cg_collection: { unlocked: [], seen_this_run: [] },
  lifetime: INITIAL_LIFETIME, playthroughs_completed: 0, gold: 50, soul_essence: 50, purchased_arcs: [], purchased_tales: [],
};
const BLEND = PACING_CONFIG.phaseBlend;
const at = (page) => ({ ...base, current_page: page });

// ── progressOf ──
t('progressOf: page 50 of 100 is 0.5', near(progressOf(at(50)), 0.5));
t('progressOf: spillover pages count as 1', progressOf(at(STORY.total_pages + 12)) === 1);
t('progressOf: scales with total_pages', near(progressOf({ ...base, current_page: 100, active_campaign: { ...STORY, total_pages: 200 } }), 0.5));

// ── getRewardMultiplier ──
t('multiplier: early page', near(getRewardMultiplier(at(10), REWARD_SCALE, BLEND), REWARD_SCALE.early));
t('multiplier: mid page', near(getRewardMultiplier(at(45), REWARD_SCALE, BLEND), REWARD_SCALE.mid));
t('multiplier: late page', near(getRewardMultiplier(at(90), REWARD_SCALE, BLEND), REWARD_SCALE.late));
t('multiplier: on a boundary it is the average of both phases', near(getRewardMultiplier(at(30), REWARD_SCALE, BLEND), (REWARD_SCALE.early + REWARD_SCALE.mid) / 2));
t('multiplier: it rises gradually across the blend band', near(getRewardMultiplier(at(28), REWARD_SCALE, BLEND), REWARD_SCALE.early * 0.7 + REWARD_SCALE.mid * 0.3));
t('multiplier: blend 0 is a hard edge', near(getRewardMultiplier(at(30), REWARD_SCALE, 0), REWARD_SCALE.mid));
t('multiplier: no phases means 1', getRewardMultiplier({ ...base, active_campaign: { total_pages: 100 }, current_page: 50 }, REWARD_SCALE, BLEND) === 1);
t('multiplier: a phase missing from the scale counts as 1', near(getRewardMultiplier(at(90), { early: 1 }, BLEND), 1));
const w = phaseWeights(0.28, STORY.phases, BLEND);
t('phase weights sum to 1', near(Object.values(w).reduce((a, b) => a + b, 0), 1));

// ── scaleReward ──
t('scaleReward: positive', scaleReward(10, 2) === 20);
t('scaleReward: negative', scaleReward(-10, 2) === -20);
t('scaleReward: rounds', scaleReward(5, 1.5) === 8 && scaleReward(5, 1.25) === 6);
t('scaleReward: never rounds a reward down to 0', scaleReward(1, 0.2) === 1 && scaleReward(-3, 0.2) === -1);
t('scaleReward: 0 stays 0', scaleReward(0, 2) === 0);
t('scaleReward: non-numbers pass through', scaleReward('x', 2) === 'x' && scaleReward(undefined, 2) === undefined);

// ── processChoice applies it ──
const run = (page, outcome) => {
  const event = { id: 're_scale', type: 'random_event', title: 's', text: '', answered: false, choices: [{ label: 'x', outcome }] };
  const r = processChoice({ ...at(page), current_event: event }, 0, STAT_CHECK_CONFIG, 'off', 10);
  return r.historyEntry;
};
t('tiered soul: early x1', run(10, { soul_delta: 10, tiered: ['soul_delta'] }).soul_delta === 10);
t('tiered soul: mid x1.5', run(45, { soul_delta: 10, tiered: ['soul_delta'] }).soul_delta === 15);
t('tiered soul: late x2', run(90, { soul_delta: 10, tiered: ['soul_delta'] }).soul_delta === 20);
t('tiered penalty scales the same way', run(90, { soul_delta: -10, tiered: ['soul_delta'] }).soul_delta === -20);
t('a raw soul_delta never scales', run(90, { soul_delta: 10 }).soul_delta === 10);
t('tiered exp scales', run(90, { exp: 2, tiered: ['exp'] }).exp_gained === 4 && run(10, { exp: 2, tiered: ['exp'] }).exp_gained === 2);
t('a raw exp never scales', run(90, { exp: 2 }).exp_gained === 2);
const mixed = run(90, { soul_delta: 10, exp: 2, tiered: ['soul_delta'] });
t('only the listed field scales', mixed.soul_delta === 20 && mixed.exp_gained === 2);
t('gold never scales', run(90, { gold_delta: 10, tiered: ['soul_delta'] }).gold_delta === 10);
t('a cost never scales', (() => {
  const event = { id: 're_cost', type: 'random_event', title: 's', text: '', answered: false, choices: [{ label: 'x', cost: { soul: 5 }, outcome: {} }] };
  return processChoice({ ...at(90), current_event: event }, 0, STAT_CHECK_CONFIG, 'off', 10).historyEntry.cost.soul === 5;
})());

// ── Tiered gold ──
t('tiered gold: early x1', run(10, { gold_delta: 30, tiered: ['gold_delta'] }).gold_delta === 30);
t('tiered gold: mid x1.5', run(45, { gold_delta: 30, tiered: ['gold_delta'] }).gold_delta === 45);
t('tiered gold: late x2', run(90, { gold_delta: 30, tiered: ['gold_delta'] }).gold_delta === 60);
t('a tiered gold penalty scales too', run(90, { gold_delta: -10, tiered: ['gold_delta'] }).gold_delta === -20);
t('a raw gold_delta still never scales', run(90, { gold_delta: 30 }).gold_delta === 30);
t('gold scaling does not touch Soul or EXP', (() => { const h = run(90, { gold_delta: 30, soul_delta: 10, exp: 2, tiered: ['gold_delta'] }); return h.gold_delta === 60 && h.soul_delta === 10 && h.exp_gained === 2; })());

// ── Global events must scale ──
const globalEv = (outcome, extra = {}, evExtra = {}) => ({ id: 'g1', category: 'filler', ...evExtra, choices: [{ label: 'x', ...extra, outcome }] });
t('global: a raw gold_delta is flagged', findGlobalScalingIssues([globalEv({ gold_delta: 10 })]).length === 1);
t('global: a tiered gold_delta is fine', findGlobalScalingIssues([globalEv({ gold_delta: 10, tiered: ['gold_delta'] })]).length === 0);
t('global: a cost is flagged', findGlobalScalingIssues([globalEv({}, { cost: { gold: 5 } })]).length === 1);
t('global: exp and Soul tiers are fine', findGlobalScalingIssues([globalEv({ exp: 1, soul_delta: -5, tiered: ['exp', 'soul_delta'] })]).length === 0);
t('a phase event may use raw gold and costs', findGlobalScalingIssues([globalEv({ gold_delta: 10 }, { cost: { gold: 5 } }, { phase: 'early' })]).length === 0);
t('a location event may use raw gold and costs', findGlobalScalingIssues([globalEv({ gold_delta: 10 }, { cost: { gold: 5 } }, { location: 'cloverleaf' })]).length === 0);
t('a discovery is not a global event', findGlobalScalingIssues([globalEv({ gold_delta: 10 }, {}, { category: 'discovery', discovers: 'cloverleaf' })]).length === 0);
t('real content: no global event has raw gold or a cost', findGlobalScalingIssues(STORY.random_events).length === 0);

// ── The builder marks content ──
const marked = STORY.random_events.some((e) => (e.choices ?? []).some((c) => c.outcome?.tiered?.length));
t('story_builder marks tiered outcomes in real content', marked);
const outcomesOf = (e) => [...(e.choices ?? []), ...(e.nodes ?? []).flatMap((n) => n.choices ?? [])]
  .flatMap((c) => [c.outcome, c.on_success, c.on_failure].filter(Boolean));
const allContent = [...STORY.intros, ...STORY.checkpoints, ...STORY.random_events, ...STORY.tales, ...STORY.arcs.flatMap((a) => a.chapter_content ?? [])];
const stringsLeft = allContent.some((e) => outcomesOf(e).some((o) => ['exp', 'soul_delta', 'gold_delta'].some((k) => typeof o[k] === 'string')));
t('no tier names are left unresolved in any content', !stringsLeft);

console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);