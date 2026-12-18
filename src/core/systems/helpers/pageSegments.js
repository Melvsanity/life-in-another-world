import { findNodeSource } from './eventHelpers';
function getNodeDef(campaign, eventId, nodeId) {
  if (!campaign || !eventId || !nodeId) return null;
  return findNodeSource(eventId, campaign)?.nodes?.find((n) => n.id === nodeId) ?? null;
}
export function snapshotNarration(event) {
  return {
    narration_text: event?.text ?? '',
    narration_image: event?.node_image ?? event?.image ?? null,
    narration_cg: event?.node_cg ?? event?.cg ?? null,
  };
}
export function resolveNext(entry, campaign) {
  if (!entry?.goto) return { hops: false, breaks: false };
  const next = findNodeSource(entry.id, campaign)?.nodes?.find((n) => n.id === entry.goto) ?? null;
  if (!next || next.exit) return { hops: false, breaks: false };
  return { hops: true, breaks: !!next.screen_break };
}
export function buildPageSegments(pageHistory, currentEvent, campaign = null) {
  let segments = [];
  const push = (seg, brk) => { if (brk && segments.length > 0) segments = []; segments.push(seg); };
  pageHistory.forEach((entry, i) => {
    if (entry.narration_text != null) {
      push({ kind: 'narration', key: `n-${i}`, text: entry.narration_text, image: entry.narration_image ?? null, cg: entry.narration_cg ?? null },
        !!getNodeDef(campaign, entry.id, entry.node_id)?.screen_break);
    }
    segments.push({ kind: 'outcome', key: `o-${i}`, entry });
  });
  const last = pageHistory.length ? pageHistory[pageHistory.length - 1] : null;
  const answered = !!last && !!currentEvent && last.id === currentEvent.id && (last.node_id ?? null) === (currentEvent.node_id ?? null);
  if (currentEvent && !answered) {
    push({ kind: 'narration', key: 'n-live', text: currentEvent.text, image: currentEvent.node_image ?? currentEvent.image ?? null, cg: currentEvent.node_cg ?? currentEvent.cg ?? null },
      !!getNodeDef(campaign, currentEvent.id, currentEvent.node_id)?.screen_break);
  }
  return { segments, answered, next: answered ? resolveNext(last, campaign) : null };
}
// Totals across the WHOLE page. `cost` is tracked separately from outcome deltas.
export function getPageRewardTotals(entries) {
  const t = { gold: 0, soul: 0, exp: 0, cost_gold: 0, cost_soul: 0, stats: {} };
  for (const e of entries) {
    t.gold += e.gold_delta || 0; t.soul += e.soul_delta || 0; t.exp += e.exp_gained || 0;
    t.cost_gold += e.cost?.gold || 0; t.cost_soul += e.cost?.soul || 0;
    for (const [k, v] of Object.entries(e.stat_delta ?? {})) t.stats[k] = (t.stats[k] || 0) + (v || 0);
  }
  return t;
}
