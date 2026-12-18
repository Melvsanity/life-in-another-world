// src/dev/tabs/flags/flagCatalog.js
// Scans the story and lists every flag it sets, requires or excludes. Nothing is saved: the scan runs on
// demand from the content already in memory, so it can never go stale.
//   unlocks: { flags }  -> SET by that event      gate: { flags } -> REQUIRED      exclude: { flags } -> EXCLUDED
//   any other `flags` list (ending conditions use flags_required / flags_excluded as plain arrays) -> "other"
// Flags are grouped by WHERE they are set: random / tale / arc / phase (intro, checkpoint, endpoint).

export const SOURCES = ['random', 'tale', 'arc', 'phase'];
const KIND_BY_PARENT = { unlocks: 'setBy', gate: 'requiredBy', exclude: 'excludedBy' };

export const usedCount = (f) => f.requiredBy.length + f.excludedBy.length + f.otherBy.length;

export function customFlag(name) {
  return { name, source: 'custom', setBy: [], requiredBy: [], excludedBy: [], otherBy: [], custom: true };
}

const namesIn = (list) => (Array.isArray(list) ? list.map((f) => (typeof f === 'string' ? f : f?.flag)).filter(Boolean) : []);

export function scanCampaign(story) {
  const found = new Map();
  const record = (name, bucket, source) => {
    if (!found.has(name)) found.set(name, { ...customFlag(name), custom: false, source: 'none', _kinds: [] });
    const entry = found.get(name);
    if (!entry[bucket].some((s) => s.label === source.label)) entry[bucket].push(source);
  };

  const seen = new WeakSet();
  const walk = (node, source, parentKey) => {
    if (Array.isArray(node)) { node.forEach((n) => walk(n, source, parentKey)); return; }
    if (!node || typeof node !== 'object' || seen.has(node)) return;
    seen.add(node);
    for (const [key, val] of Object.entries(node)) {
      if (key === 'flags') {
        const bucket = KIND_BY_PARENT[parentKey] ?? 'otherBy';
        namesIn(val).forEach((name) => record(name, bucket, source));
      } else if (key === 'flags_required' || key === 'flags_excluded') {
        namesIn(val).forEach((name) => record(name, 'otherBy', source));
      } else {
        walk(val, source, key);
      }
    }
  };
  const scan = (item, kind, label) => walk(item, { kind, label }, null);

  [...(story?.intros ?? []), ...(story?.checkpoints ?? [])].forEach((e) => scan(e, 'phase', e.id));
  (story?.random_events ?? []).forEach((e) => scan(e, 'random', e.id));
  (story?.tales ?? []).forEach((e) => scan(e, e.arc_id ? 'arc' : 'tale', e.id));
  (story?.arcs ?? []).forEach((arc) => {
    const { chapter_content, ...meta } = arc;
    scan(meta, 'arc', arc.id);
    (chapter_content ?? []).forEach((ch, i) => scan(ch, 'arc', `${arc.id} ch${i + 1}`));
  });
  ['endings', 'epilogues', 'failure_endings'].forEach((pool) => (story?.[pool] ?? []).forEach((e) => scan(e, 'ending', `ending ${e.id}`)));

  const flat = (list) => list.map((s) => s.label);
  return [...found.values()]
    .map((f) => ({
      name: f.name, custom: false,
      source: f.setBy[0]?.kind ?? 'none', // where it is set; 'none' = nothing sets it
      setBy: flat(f.setBy), requiredBy: flat(f.requiredBy), excludedBy: flat(f.excludedBy), otherBy: flat(f.otherBy),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}