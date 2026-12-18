// src/core/systems/helpers/eventHelpers.js
import { resolveFlagGate, isSoulGateSet, resolveSoulGate } from '../gates/conditionGates';
import { resolveNodeText } from './textHelpers';

export function isExcluded(exclude, worldFlags, soulEssence) {
  if (!exclude) return false;
  if (exclude.flags?.length && resolveFlagGate(exclude.flags, worldFlags)) return true;
  if (isSoulGateSet(exclude.soul) && resolveSoulGate(exclude.soul, soulEssence)) return true;
  return false;
}
export const hasNodeGraph = (e) => Array.isArray(e?.nodes) && e.nodes.length > 0;

function allEvents(campaign) {
  return [
    ...(campaign.random_events ?? []),
    ...(campaign.tales ?? []),
    ...(campaign.arcs ?? []).flatMap((a) => a.chapter_content ?? []),
    ...(campaign.intros ?? []),
    ...(campaign.checkpoints ?? []),
  ];
}
export const findNodeSource = (id, campaign) => allEvents(campaign).find((e) => e.id === id && hasNodeGraph(e)) ?? null;
export function findOwningArcId(eventId, campaign) {
  const arc = (campaign.arcs ?? []).find((a) => (a.chapter_content ?? []).some((c) => c.id === eventId));
  return arc?.id ?? null;
}

// A choice's optional `cost: { gold?, soul? }` is paid up front.
export function canAfford(cost, gold, soul) {
  if (!cost) return true;
  return gold >= (cost.gold ?? 0) && soul >= (cost.soul ?? 0);
}

// Hides choices whose flag/stat/soul requirements fail. Unaffordable choices stay
// visible; the UI disables them (see EventCard) and processChoice re-checks.
export function filterChoicesByRequires(choices, worldFlags, stats, soulEssence) {
  if (!choices) return [];
  return choices.filter((c) => {
    const flagsOk = !c.requires?.flags?.length || c.requires.flags.every((f) => worldFlags.includes(f));
    const statsOk = !c.requires?.stats || Object.entries(c.requires.stats).every(([s, min]) => (stats[s] ?? 0) >= min);
    return flagsOk && statsOk && resolveSoulGate(c.requires?.soul, soulEssence);
  });
}
export function flattenNode(source, nodeId, worldFlags, stats, soulEssence) {
  const node = source.nodes.find((n) => n.id === nodeId) ?? source.nodes[0];
  return {
    id: source.id, type: source.type, title: source.title,
    node_image: node.image ?? null, node_cg: node.cg ?? null, node_id: node.id,
    text: resolveNodeText(node.text, node.text_variants, worldFlags),
    choices: filterChoicesByRequires(node.choices, worldFlags, stats, soulEssence),
  };
}
// Missing goto, or a goto to an `exit` node / missing node, ends the page.
export function isExitTarget(sourceId, targetNodeId, campaign) {
  if (!targetNodeId) return true;
  const source = findNodeSource(sourceId, campaign);
  if (!source) return true;
  const node = source.nodes.find((n) => n.id === targetNodeId);
  if (!node) { console.warn(`isExitTarget: '${sourceId}' has no node '${targetNodeId}'.`); return true; }
  return !!node.exit;
}