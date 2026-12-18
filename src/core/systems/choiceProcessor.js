// src/core/systems/choiceProcessor.js
import { resolveCheck } from './checkResolver';
import { computeChoicePoints, computeChoiceBonuses, getDifficultyMultiplier } from './formulas/pointFormulas';
import { applyExp } from './formulas/levelFormulas';
import { getRewardMultiplier, scaleReward } from './formulas/rewardFormulas';
import { flattenFlagUnlocks } from './helpers/flagHelpers';
import { buildVars, interpolateText } from './helpers/textHelpers';
import { isExitTarget, canAfford } from './helpers/eventHelpers';
import { LEVEL_CONFIG, STAT_LIMITS, REWARD_SCALE, PACING_CONFIG } from '../config/engine_defaults';
import { EVENT_TYPE } from '../data/constants';

// Order of operations: pay cost -> roll -> apply outcome. Gold and Soul floor at 0.
// Tiered rewards (soul_delta / exp / gold_delta written as tier names, listed in outcome.tiered) scale with progression;
// raw numbers, costs, refunds and stat deltas never do.
// Returns null if there is no such choice, it is unaffordable, or the page was already answered.
export function processChoice(state, choiceIndex, checkConfig, devMode, devFixedRollD20) {
  const ev = state.current_event;
  if (ev?.answered) return null; // one answer per page/node
  const choice = ev?.choices?.[choiceIndex];
  if (!choice) return null;
  if (!canAfford(choice.cost, state.gold, state.soul_essence)) return null;

  const cost = { gold: choice.cost?.gold ?? 0, soul: choice.cost?.soul ?? 0 };
  const updates = { current_event: { ...ev, answered: true } }; // pageAdvancer requires this

  let rollResult = null;
  let outcome;
  if (choice.stat_check?.stat) {
    rollResult = resolveCheck({
      statValue: state.stats[choice.stat_check.stat] || 2,
      dcTier: choice.stat_check.dc,
      currentPage: state.current_page,
      totalPages: state.active_campaign.total_pages,
      eventType: ev.type,
      difficulty: state.difficulty,
      config: checkConfig, devMode, devFixedRollD20,
    });
    rollResult.choice_label = choice.label;
    outcome = rollResult.outcome === 'success' || rollResult.outcome === 'critical_success' ? choice.on_success : choice.on_failure;
  } else {
    outcome = choice.outcome;
  }

  // Progression scaling: only fields the builder marked as tiered.
  const multiplier = getRewardMultiplier(state, REWARD_SCALE, PACING_CONFIG.phaseBlend);
  const scaled = (field) => (outcome?.tiered?.includes(field) ? scaleReward(outcome[field], multiplier) : outcome?.[field]);
  const outcomeSoul = scaled('soul_delta');
  const outcomeExp = scaled('exp');
  const outcomeGold = scaled('gold_delta');

  // Economy
  const goldAfterCost = state.gold - cost.gold;
  const soulAfterCost = state.soul_essence - cost.soul;
  const newGold = Math.max(0, goldAfterCost + (outcomeGold ?? 0));
  const newSoul = Math.max(0, soulAfterCost + (outcomeSoul ?? 0));
  const goldDelta = newGold - goldAfterCost;
  const soulDelta = newSoul - soulAfterCost;
  updates.gold = newGold;
  updates.soul_essence = newSoul;

  // Flags (de-duplicated)
  if (outcome?.unlocks?.flags?.length) updates.world_flags = [...new Set([...state.world_flags, ...flattenFlagUnlocks(outcome.unlocks.flags)])];

  // CGs
  const requested = [...(outcome?.unlocks?.cg ? [outcome.unlocks.cg] : []), ...(outcome?.unlocks?.cgs ?? [])];
  const newCgs = [...new Set(requested)].filter((id) => !state.cg_collection.unlocked.includes(id));
  if (newCgs.length) updates.cg_collection = { ...state.cg_collection, unlocked: [...state.cg_collection.unlocked, ...newCgs] };

  // Stats (limits from config)
  const appliedStatDelta = {};
  if (outcome?.stat_delta) {
    const stats = { ...state.stats };
    for (const [k, d] of Object.entries(outcome.stat_delta)) {
      stats[k] = Math.min(STAT_LIMITS.max, Math.max(STAT_LIMITS.min, (stats[k] ?? STAT_LIMITS.min) + d));
      appliedStatDelta[k] = d;
    }
    updates.stats = stats;
  }

  // Seen tracking
  if (ev.type === EVENT_TYPE.RANDOM && !state.seen_random_events.includes(ev.id)) updates.seen_random_events = [...state.seen_random_events, ev.id];
  if (ev.type === EVENT_TYPE.TALE && !state.seen_tales.includes(ev.id)) updates.seen_tales = [...state.seen_tales, ev.id];

  // EXP
  const passed = rollResult && (rollResult.outcome === 'success' || rollResult.outcome === 'critical_success');
  let expGained = outcomeExp ?? 0;
  if (passed) expGained += LEVEL_CONFIG.exp.statCheckPass;
  if (outcome?.arc_complete) expGained += LEVEL_CONFIG.exp.arcComplete;
  else if (outcome?.chapter_complete) expGained += LEVEL_CONFIG.exp.chapterComplete;
  if (state.level >= LEVEL_CONFIG.maxLevel) expGained = 0;
  if (expGained > 0) {
    const lv = applyExp(state.level, state.exp, expGained, LEVEL_CONFIG);
    updates.level = lv.level; updates.exp = lv.exp;
    updates.pending_stat_points = state.pending_stat_points + lv.points;
  }

  // Score
  const raw = computeChoicePoints(ev.type, rollResult) + computeChoiceBonuses(!!outcome?.chapter_complete, !!outcome?.arc_complete, newCgs.length);
  const earned = Math.round(raw * getDifficultyMultiplier(state.difficulty));
  updates.run_score = state.run_score + earned;

  const historyEntry = {
    id: ev.id, node_id: ev.node_id ?? null, type: ev.type, title: ev.title, text: ev.text,
    choice_made: choice.label, roll_result: rollResult,
    outcome_text: interpolateText(outcome?.text, buildVars(state)),
    goto: outcome?.goto ?? null,
    chapter_complete: !!outcome?.chapter_complete, arc_complete: !!outcome?.arc_complete, arc_end: !!outcome?.arc_end,
    is_terminal: isExitTarget(ev.id, outcome?.goto, state.active_campaign),
    cost, gold_delta: goldDelta, soul_delta: soulDelta,
    stat_delta: outcome?.stat_delta ? appliedStatDelta : null,
    cg_unlocks: newCgs, points_earned: earned, exp_gained: expGained,
    outcome_image: outcome?.image ?? null, outcome_cg: outcome?.cg ?? null,
  };
  return { updates, rollResult, historyEntry, newlyUnlockedCGs: newCgs };
}