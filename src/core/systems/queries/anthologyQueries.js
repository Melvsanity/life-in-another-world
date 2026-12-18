// src/core/systems/queries/anthologyQueries.js
// Ownership = free by default OR bought OR a chain member whose head was bought.
// The store only persists purchases (the head's id), never the members'.
export const isOwned = (item, purchased) =>
  !!item.owned_by_default || purchased.includes(item.id) || (!!item.chain_head && purchased.includes(item.chain_head));

// Tales tab: arc openers (arc_id) and chain members (chain_head) are hidden.
// A chain head carries `acts` (head first, then members by `act`, else authored order).
export const getTaleCards = (story) => {
  const tales = story.tales ?? [];
  return tales
    .filter((t) => !t.arc_id && !t.chain_head)
    .map((t) => {
      const members = tales.filter((m) => m.chain_head === t.id).sort((a, b) => (a.act ?? 0) - (b.act ?? 0));
      if (!members.length) return t;
      return { ...t, title: t.chain_title ?? t.title, acts: [t, ...members].map((a) => ({ id: a.id, title: a.title, stub: !!a.stub })) };
    });
};

export const getArcCards = (story) =>
  (story.arcs ?? []).map((a) => ({
    id: a.id, title: a.title, icon: a.icon, price: a.price, owned_by_default: a.owned_by_default,
    chapters: (a.chapter_content ?? []).map((c) => ({ id: c.id, title: c.title, stub: !!c.stub })),
  }));

export function getCompletionPercent(story, purchasedTales, purchasedArcs) {
  const items = [...getTaleCards(story).map((t) => isOwned(t, purchasedTales)), ...(story.arcs ?? []).map((a) => isOwned(a, purchasedArcs))];
  return items.length ? Math.round((items.filter(Boolean).length / items.length) * 100) : 0;
}