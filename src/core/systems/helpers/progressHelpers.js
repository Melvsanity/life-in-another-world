// src/core/systems/helpers/progressHelpers.js
// Where the run is, as a fraction of total_pages, and how much of each phase applies there.
// Shared by the scheduler (category shares) and the reward scaling. Pure.

// Progress through the run, 0..1. Pages past total_pages (spillover) count as 1.
export function progressOf(state) {
  const total = Math.max(1, state.active_campaign?.total_pages ?? 1);
  return Math.min(state.current_page, total) / total;
}

// How much of each phase applies at this progress. Away from a boundary it is one phase at weight 1. Within a band of
// `blend` (a fraction of the run) centered on a boundary, the two neighbouring phases are blended linearly, so values
// change gradually instead of jumping. blend 0 = hard edge. A phase starts at its `from` (story/world.js PHASES).
// Weights always sum to 1. No phases = no weights.
export function phaseWeights(progress, phases, blend = 0) {
  const list = Object.entries(phases ?? {}).sort((a, b) => a[1][0] - b[1][0]);
  if (!list.length) return {};
  let idx = 0;
  list.forEach(([, win], i) => { if (i === 0 || progress > win[0]) idx = i; }); // a boundary belongs to the earlier phase
  const half = (blend ?? 0) / 2;
  if (half > 0) {
    for (let i = 1; i < list.length; i++) {
      const boundary = list[i][1][0];
      if (progress > boundary - half && progress < boundary + half) {
        const t = (progress - (boundary - half)) / (2 * half);
        return { [list[i - 1][0]]: 1 - t, [list[i][0]]: t };
      }
    }
  }
  return { [list[idx][0]]: 1 };
}