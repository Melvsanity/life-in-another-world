// tools/expand.mjs
// Tests for the authoring shortcuts (phase / location / district / discovers / reward tiers).
// === HOW TO RUN ===
// npx esbuild tools/expand.mjs --bundle --platform=node --format=esm --outfile=tools/.out/expand.mjs; node tools/.out/expand.mjs
import { PHASES, LOCATIONS } from '../src/content/story/world';
import { REWARD_TIERS } from '../src/core/config/engine_defaults';
import { expandEvent, resolveTiers, windowRange } from '../src/core/systems/helpers/storyExpand';

const WORLD = { PHASES, LOCATIONS };
let fails = 0;
const t = (name, cond) => { console.log(cond ? 'PASS' : 'FAIL', name); if (!cond) fails++; };
const flagsOf = (e) => (e.gate?.flags ?? []).map((f) => f.flag);
const throws = (fn) => { try { fn(); return false; } catch { return true; } };

// ── Phases (fractions of total_pages) ──
let e = expandEvent({ id: 'p1', phase: 'early' }, WORLD, 100);
t('phase early on 100 pages -> 2..30', e.gate.page.min === 2 && e.gate.page.max === 30);

e = expandEvent({ id: 'p2', phase: 'mid' }, WORLD, 100);
t('phase mid on 100 pages -> 30..60', e.gate.page.min === 30 && e.gate.page.max === 60);

e = expandEvent({ id: 'p3', phase: 'late' }, WORLD, 100);
t('late phase is open-ended (no max)', e.gate.page.min === 60 && !('max' in e.gate.page));

e = expandEvent({ id: 'p4', phase: ['early', 'mid'] }, WORLD, 100);
t('phase list spans first start to last end', e.gate.page.min === 2 && e.gate.page.max === 60);

e = expandEvent({ id: 'p5', phase: ['mid', 'late'] }, WORLD, 100);
t('a list that includes an open-ended phase has no max', e.gate.page.min === 30 && !('max' in e.gate.page));

e = expandEvent({ id: 'p6', phase: 'mid' }, WORLD, 200);
t('phases scale with total_pages (200 pages)', e.gate.page.min === 60 && e.gate.page.max === 120);

e = expandEvent({ id: 'p7', phase: 'mid' }, WORLD, 500);
t('phases scale with total_pages (500 pages)', e.gate.page.min === 150 && e.gate.page.max === 300);

e = expandEvent({ id: 'p8', phase: 'early', gate: { page: { min: 5, max: 9 } } }, WORLD, 100);
t('a hand-written page gate wins over phase', e.gate.page.min === 5 && e.gate.page.max === 9);

e = expandEvent({ id: 'p9', phase: 'nope' }, WORLD, 100);
t('an unknown phase adds no page gate (the validator warns)', e.gate === undefined);

t('a phase without total_pages fails loudly', throws(() => expandEvent({ id: 'p10', phase: 'early' }, WORLD)));
t('a location without total_pages fails loudly', throws(() => expandEvent({ id: 'p11', location: 'cloverleaf' }, WORLD)));
t('a discovery without total_pages fails loudly', throws(() => expandEvent({ id: 'p12', discovers: 'cloverleaf' }, WORLD)));

t('windowRange never starts before page 2', windowRange([0, 0.1], 100).min === 2);
t('windowRange with a null end is open-ended', !('max' in windowRange([0.4, null], 100)) && windowRange([0.4, null], 100).min === 40);

// ── Location windows (fractions) ──
e = expandEvent({ id: 'w1', location: 'cloverleaf' }, WORLD, 100);
t('location uses its window (2..60)', flagsOf(e).includes('vil_cloverleaf_enter') && e.gate.page.min === 2 && e.gate.page.max === 60);

e = expandEvent({ id: 'w2', location: 'cindergate', district: 'red_light' }, WORLD, 100);
t('open-ended location window has no max', e.gate.page.min === 40 && !('max' in e.gate.page));

e = expandEvent({ id: 'w3', discovers: 'ironvein' }, WORLD, 200);
t('discovery takes its location window (ironvein on 200 pages -> 40..160)', e.gate.page.min === 40 && e.gate.page.max === 160);

e = expandEvent({ id: 'w4', location: 'cloverleaf', phase: 'late' }, WORLD, 100);
t('an explicit phase wins over the location window', e.gate.page.min === 60 && !('max' in e.gate.page));

// ── The old zone system is gone ──
e = expandEvent({ id: 'z0', zone: 'village' }, WORLD, 100);
t('a leftover zone field adds no page gate (the validator warns)', e.gate === undefined);

e = expandEvent({ id: 'z1', zone: 'village', phase: 'late' }, WORLD, 100);
t('a stale zone next to a phase is ignored', e.gate.page.min === 60);

// ── Districts, flags, discovery excludes ──
e = expandEvent({ id: 'f', location: 'cindergate', district: 'blacksmith_quarter' }, WORLD, 100);
t('pass district needs enter + pass', flagsOf(e).includes('city_cindergate_enter') && flagsOf(e).includes('city_cindergate_pass'));

e = expandEvent({ id: 'g', location: 'cindergate', district: 'red_light' }, WORLD, 100);
t('open district needs enter only', flagsOf(e).includes('city_cindergate_enter') && !flagsOf(e).includes('city_cindergate_pass'));

e = expandEvent({ id: 'h', location: 'cloverleaf', gate: { page: { min: 5, max: 9 }, flags: [{ flag: 'x' }] } }, WORLD, 100);
t('hand-written page wins; authored flags kept', e.gate.page.min === 5 && e.gate.page.max === 9 && flagsOf(e).includes('x') && flagsOf(e).includes('vil_cloverleaf_enter'));

e = expandEvent({ id: 'i', discovers: 'cloverleaf' }, WORLD, 100);
t('discovers adds an OR exclude on enter/deny', e.exclude.flags[0].or.includes('vil_cloverleaf_enter') && e.exclude.flags[0].or.includes('vil_cloverleaf_deny'));

e = expandEvent({ id: 'j', discovers: 'cloverleaf', exclude: { flags: [{ flag: 'mine' }] } }, WORLD, 100);
t('an authored exclude is kept', e.exclude.flags.length === 1 && e.exclude.flags[0].flag === 'mine');

const plain = { id: 'p' };
t('event with no shortcuts is returned untouched', expandEvent(plain, WORLD) === plain);

// ── Reward tiers ──
const src = { id: 'k', choices: [
  { label: 'x', outcome: { soul_delta: '-small', exp: 'medium', gold_delta: 5 } },
  { label: 'y', stat_check: { stat: 'int', dc: 'easy' }, on_success: { exp: 'large', soul_delta: 3 }, on_failure: { soul_delta: 'smal' } },
] };
const r = resolveTiers(src, REWARD_TIERS);
t("'-small' soul becomes the negative tier", r.choices[0].outcome.soul_delta === -REWARD_TIERS.soul.small);
t("'medium' exp becomes the tier number", r.choices[0].outcome.exp === REWARD_TIERS.exp.medium);
t('a raw gold_delta is left alone', r.choices[0].outcome.gold_delta === 5);
t('on_success tiers resolve and raw numbers pass through', r.choices[1].on_success.exp === REWARD_TIERS.exp.large && r.choices[1].on_success.soul_delta === 3);
t('an unknown tier is left as written for the validator', r.choices[1].on_failure.soul_delta === 'smal');
t('the source event is not mutated', src.choices[0].outcome.soul_delta === '-small' && src.choices[0].outcome.tiered === undefined);

// `tiered` lists exactly the fields that were written as tier names
t('tier names mark their fields as tiered', r.choices[0].outcome.tiered.length === 2 && r.choices[0].outcome.tiered.includes('soul_delta') && r.choices[0].outcome.tiered.includes('exp'));
t('only the tier-named field is marked (raw soul_delta is not)', r.choices[1].on_success.tiered.length === 1 && r.choices[1].on_success.tiered[0] === 'exp');
t('an unknown tier is not marked', r.choices[1].on_failure.tiered === undefined);
t('an outcome with only raw numbers is not marked', resolveTiers({ id: 'raw', choices: [{ label: 'r', outcome: { soul_delta: 5, exp: 2, gold_delta: 1 } }] }, REWARD_TIERS).choices[0].outcome.tiered === undefined);

// ── Gold tiers ──
const g = resolveTiers({ id: 'g', choices: [
  { label: 'a', outcome: { gold_delta: 'medium' } },
  { label: 'b', outcome: { gold_delta: '-small', soul_delta: 3 } },
  { label: 'c', outcome: { gold_delta: 25 } },
] }, REWARD_TIERS);
t("'medium' gold becomes the tier number", g.choices[0].outcome.gold_delta === REWARD_TIERS.gold.medium);
t("'-small' gold becomes the negative tier", g.choices[1].outcome.gold_delta === -REWARD_TIERS.gold.small);
t('a tier-named gold_delta is marked tiered', g.choices[0].outcome.tiered[0] === 'gold_delta');
t('only gold is marked when only gold is a tier name', g.choices[1].outcome.tiered.length === 1 && g.choices[1].outcome.tiered[0] === 'gold_delta');
t('a raw gold_delta is left alone and not marked', g.choices[2].outcome.gold_delta === 25 && g.choices[2].outcome.tiered === undefined);

const nodes = resolveTiers({ id: 'n', nodes: [{ id: 'start', choices: [{ label: 'a', outcome: { exp: 'small' } }] }, { id: 'exit', exit: true }] }, REWARD_TIERS);
t('node graphs resolve tiers too', nodes.nodes[0].choices[0].outcome.exp === REWARD_TIERS.exp.small && nodes.nodes[1].exit === true);
t('node graphs mark tiered fields too', nodes.nodes[0].choices[0].outcome.tiered[0] === 'exp');

console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);