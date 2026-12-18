// src/core/systems/helpers/phaseHelpers.js
// Run-time phase setup. Each run: pick ONE intro, and roll one page per checkpoint/endpoint inside its page_range.
// Rolling up front guarantees every phase appears by the END of its range (the roll can never exceed range.max),
// and phases stay in story order (a phase never rolls earlier than the one before it).
const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

export const pickIntro = (story) => story.intros[Math.floor(Math.random() * story.intros.length)];

export function rollPhasePages(story) {
  const pages = {};
  let prev = 1;
  for (const cp of story.checkpoints) {
    const r = cp.page_range ?? { min: cp.page ?? prev, max: cp.page ?? prev };
    const lo = Math.max(r.min, prev);
    const hi = Math.max(lo, r.max);
    pages[cp.id] = randInt(lo, hi);
    prev = pages[cp.id];
  }
  return pages;
}

// The ordered list the engine reads: [chosen intro @ page 1, ...checkpoints @ rolled pages].
// Rebuilt from (intro_id, phase_pages) on resume, so only those two are saved.
export function buildRunPhases(story, introId, pages) {
  const intro = story.intros.find((i) => i.id === introId) ?? story.intros[0];
  return [
    { ...intro, page: 1 },
    ...story.checkpoints.map((c) => ({ ...c, page: pages?.[c.id] ?? c.page_range?.min ?? c.page ?? 1 })),
  ];
}