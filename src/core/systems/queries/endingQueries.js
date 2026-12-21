// src/core/systems/queries/endingQueries.js
// Ending lookups + Codex lists (codexQueries merged in). kind: 'main' | 'sub_epilogue' | 'failure'
import { STORY } from '../../data/content_registry';

let _index = null;
function getIndex() {
  if (_index) return _index;
  _index = new Map();
  for (const [kind, pool] of [['main', STORY.epilogues], ['sub_epilogue', STORY.sub_epilogues], ['failure', STORY.failure_epilogues]]) {
    for (const e of pool ?? []) if (!_index.has(e.id)) _index.set(e.id, { ...e, kind });
  }
  return _index;
}
export const getEndingById = (id) => getIndex().get(id) ?? null;
export const getAllEndings = () => [...getIndex().values()];
export const getSeenEndingIds = (seen) => new Set(seen ?? []);

const humanize = (id) => String(id).replace(/^(ending|failure|epilogue)_/, '').split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
export function getResultLabel(entry) {
  const f = entry?.result_id ? getEndingById(entry.result_id) : null;
  if (f) return f.kind === 'failure' ? `Game over: ${f.title}` : f.title;
  return entry?.result_id ? humanize(entry.result_id) : 'Unknown';
}