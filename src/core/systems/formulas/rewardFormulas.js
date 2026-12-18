// src/core/systems/formulas/rewardFormulas.js
// Progression scaling for TIERED rewards. Pure.
// Only outcome fields written as tier names ('small', '-medium', ...) scale: story_builder marks them with
// `tiered: ['soul_delta', 'exp']` on the outcome. Raw numbers, gold and costs never scale.
import { phaseWeights, progressOf } from '../helpers/progressHelpers';

// The multiplier for the current page: each phase's multiplier (`scale`, from REWARD_SCALE), weighted by how much of
// that phase applies (blended near boundaries, see phaseWeights). 1 when the story has no phases.
export function getRewardMultiplier(state, scale, blend = 0) {
  const weights = Object.entries(phaseWeights(progressOf(state), state.active_campaign?.phases, blend));
  if (!weights.length) return 1;
  return weights.reduce((sum, [id, w]) => sum + (scale?.[id] ?? 1) * w, 0);
}

// Scales a reward or penalty, rounded to a whole number and never to 0 (so 'small' stays at least 1 either way).
// Non-numbers and 0 pass through.
export function scaleReward(value, multiplier) {
  if (typeof value !== 'number' || value === 0 || !Number.isFinite(multiplier)) return value;
  return Math.sign(value) * Math.max(1, Math.round(Math.abs(value) * multiplier));
}