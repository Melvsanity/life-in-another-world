// src/core/systems/checkResolver.js
import { getBaseSuccessPercent } from './formulas/statFormulas';

export const DevRollMode = { OFF: 'off', ALWAYS_PASS: 'always_pass', ALWAYS_FAIL: 'always_fail', FIXED: 'fixed' };

// Pure: the chance (0..1) that a check passes, plus the parts it is made of. No roll happens here.
// Used by resolveCheck below AND by the UI to show the odds, so the two can never disagree.
export function getCheckChance({ statValue, dcTier, currentPage, totalPages, eventType, difficulty = 1, config }) {
  const { basePercent, overcapBonus } = getBaseSuccessPercent(statValue, config.statBase);
  const dcMod = config.dcModifiers[dcTier] ?? 0;
  // Clamped so spillover pages never push difficulty past its intended maximum.
  const pageMod = (Math.min(currentPage, totalPages) / Math.max(1, totalPages)) * config.pageScaleMaxPenalty;
  const typeMod = config.eventTypeModifiers[eventType] ?? 0;
  const diffMod = config.difficultyModifiers?.[difficulty] ?? 0;
  const finalPercent = basePercent / 100 + dcMod + pageMod + typeMod + diffMod;
  const threshold = Math.min(config.probCeiling - 0.05, Math.max(config.probFloorDefault + 0.01, finalPercent));
  return { threshold, basePercent, overcapBonus, dcMod, pageMod, typeMod, diffMod };
}

export function resolveCheck({ statValue, dcTier, currentPage, totalPages, eventType, difficulty = 1, config, devMode = DevRollMode.OFF, devFixedRollD20 = 10 }) {
  const { threshold, basePercent, overcapBonus, dcMod, pageMod, typeMod, diffMod } =
    getCheckChance({ statValue, dcTier, currentPage, totalPages, eventType, difficulty, config });

  let roll;
  if (devMode === DevRollMode.ALWAYS_PASS) roll = 0.97;
  else if (devMode === DevRollMode.ALWAYS_FAIL) roll = 0.02;
  else if (devMode === DevRollMode.FIXED) roll = devFixedRollD20 / 20;
  else roll = Math.random();

  let outcome;
  if (roll > 0.95) outcome = 'critical_success';
  else if (roll < config.probFloorDefault) outcome = 'critical_failure';
  else if (roll >= 1 - threshold) outcome = 'success';
  else outcome = 'failure';

  return {
    roll: Math.round(roll * 100), success_chance: Math.round(threshold * 100), dc: dcTier, outcome,
    _debug: { base: Math.round(basePercent), dcMod, pageMod, typeMod, diffMod, overcap: Math.round(overcapBonus) },
  };
}