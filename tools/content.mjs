// tools/content.mjs: content check for authoring. Errors exit 1; warnings don't (STRICT=1 makes them).
// npx esbuild tools/content.mjs --bundle --platform=node --format=esm --outfile=tools/.out/content.mjs; node tools/.out/content.mjs
import { STORY } from '../src/core/data/content_registry';
import { WORLD } from '../src/content/story/world';
import { validateStory } from '../src/core/systems/helpers/storyValidation';

const errors = [], warnings = [];
const all = [...STORY.intros, ...STORY.checkpoints, ...STORY.random_events, ...STORY.tales];
const outcomes = (c) => [c.outcome, c.on_success, c.on_failure].filter(Boolean);

all.forEach((e, i) => {
  const name = e.id ?? `#${i} (keys: ${Object.keys(e).slice(0, 6).join(', ')})`;
  if (!e.id) errors.push(`${name}: no id (check the barrel spreads)`);
    if (!e.stub && e.type !== 'main_endpoint' && !Array.isArray(e.choices) && !Array.isArray(e.nodes)) errors.push(`${name}: no choices and no nodes`);
  const choices = e.nodes ? e.nodes.flatMap((n) => n.choices ?? []) : e.choices ?? [];
  if (choices.some((c) => (c.on_failure?.soul_delta ?? 0) > 0)) warnings.push(`${name}: gives Soul on a failed check`);
  if (choices.some((c) => c.stat_check && (!c.on_success || !c.on_failure))) errors.push(`${name}: stat_check without on_success and on_failure`);
  if (!e.nodes) return;

  const ids = e.nodes.map((n) => n.id);
  if (new Set(ids).size !== ids.length) errors.push(`${name}: duplicate node id`);
  if (!ids.includes('start')) errors.push(`${name}: no 'start' node`);
  const reached = new Set();
  const queue = [ids.includes('start') ? 'start' : ids[0]];
  while (queue.length) {
    const id = queue.pop();
    if (reached.has(id)) continue;
    reached.add(id);
    const node = e.nodes.find((n) => n.id === id);
    (node?.choices ?? []).flatMap(outcomes).forEach((o) => {
      if (!o.goto) return;
      if (ids.includes(o.goto)) queue.push(o.goto);
      else errors.push(`${name}: goto '${o.goto}' does not exist`);
    });
  }
  ids.filter((id) => !reached.has(id)).forEach((id) => warnings.push(`${name}: node '${id}' is unreachable`));
});

validateStory(STORY, WORLD, (m) => warnings.push(m));

// ── Inventory ──
const table = {};
STORY.random_events.forEach((e) => {
  const scope = e.location ?? e.discovers ?? (e.phase ? [].concat(e.phase).join('+') : e.gate?.page ? 'page-gated' : 'global');
  const cat = e.category ?? 'none';
  table[scope] ??= {};
  table[scope][cat] = (table[scope][cat] ?? 0) + 1;
});
console.log(`\nCONTENT: ${STORY.intros.length} intros, ${STORY.checkpoints.length} checkpoints, ${STORY.random_events.length} random events, ${STORY.tales.length} tale events`);
console.table(table);

const tales = {};
STORY.tales.filter((x) => !x.chain_head).forEach((head) => {
  const acts = head.chain_id ? STORY.tales.filter((x) => x.chain_id === head.chain_id).length : 1;
  tales[head.id] = { acts, price: head.owned_by_default ? 'free' : head.price ?? 'MISSING' };
  if (!head.owned_by_default && head.price == null) errors.push(`${head.id}: not free and has no price`);
});
console.table(tales);

const print = (label, list) => { console.log(`\n${label} (${list.length})`); list.forEach((m) => console.log('  -', m)); };
print('ERRORS', errors);
print('WARNINGS', warnings);
process.exit(errors.length || (process.env.STRICT && warnings.length) ? 1 : 0);