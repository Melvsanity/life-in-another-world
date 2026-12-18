// Score math + points→GEM conversion (costFormulas folded in).
export const POINTS_CONFIG = {
  random_event: { narrative: 1, success: 3, criticalSuccess: 5, failure: 0 },
  tale: { narrative: 2, success: 6, criticalSuccess: 10, failure: 1 },
  arc: { narrative: 4, success: 12, criticalSuccess: 20, failure: 2 },
  main_intro: { narrative: 5, success: 8, criticalSuccess: 12, failure: 3 },
  main_checkpoint: { narrative: 8, success: 12, criticalSuccess: 18, failure: 4 },
  main_endpoint: { narrative: 15, success: 20, criticalSuccess: 30, failure: 8 },
};
export const BONUS_CHAPTER_COMPLETE = 25;
export const BONUS_ARC_COMPLETE = 50;
export const BONUS_CG_UNLOCK = 10;
export const DEFAULT_ENDING_POINTS = 30;
export const EPILOGUE_POINTS = 15;
export const DEFAULT_FAILURE_POINTS = 15;
export const DIFFICULTY_MULTIPLIER = { 1: 1.0, 2: 1.5, 3: 2.0 };
export const GEM_CONVERSION_RATE = 100;

export function computeChoicePoints(eventType, rollResult) {
  const t = POINTS_CONFIG[eventType];
  if (!t) return 0;
  if (!rollResult) return t.narrative;
  if (rollResult.outcome === 'critical_success') return t.criticalSuccess;
  if (rollResult.outcome === 'success') return t.success;
  if (rollResult.outcome === 'critical_failure') return 0;
  return t.failure;
}
export function computeChoiceBonuses(chapterComplete, arcComplete, newCgCount) {
  return (chapterComplete ? BONUS_CHAPTER_COMPLETE : 0) + (arcComplete ? BONUS_ARC_COMPLETE : 0) + BONUS_CG_UNLOCK * newCgCount;
}
export const getEndingPoints = (e) => e?.points ?? DEFAULT_ENDING_POINTS;
export const getFailurePoints = (e) => e?.points ?? DEFAULT_FAILURE_POINTS;
export const getDifficultyMultiplier = (d) => DIFFICULTY_MULTIPLIER[d] ?? 1.0;
export const pointsToGems = (points) => Math.floor(points / GEM_CONVERSION_RATE);