// src/core/systems/pageAdvancer.js
// Pure. advancePage returns { outcome, updates }. outcome: 'node_hopped' | 'continue' | 'game_over' | 'noop'.
// 'noop' = nothing to advance (no page showing, or the page isn't answered yet); updates is {}.
// finishRun returns the patch that concludes a run with an Epilogue (called by gameEngine on the Endpoint's page).
//
// Rules:
//  - A page can only be advanced after it was answered (current_event.answered, set by processChoice).
//    A page with no choices has no Continue button; that is an authoring error (storyValidation warns).
//  - Checkpoints are plain narrative pages (costs live on choices). Several can share one page:
//    the page number is held while another unresolved checkpoint is due on the same page.
//  - Soul Essence 0: leaving a page at 0 (after drain and tolls) sets soul_zero_warning. Leaving the NEXT page still
//    at 0 = game over. This includes the page just before the Endpoint. A held checkpoint page skips the check.
import { findNodeSource, flattenNode } from './helpers/eventHelpers';
import { buildVars, interpolateText } from './helpers/textHelpers';
import { onTalePageEnd, rollTaleCooldown } from './taleTracker';
import { findBestMatch, findAllMatches } from './endingMatcher';
import { makeLeaderboardEntry } from './queries/leaderboardQueries';
import { addFinishedRun, sumRunGains } from './helpers/lifetimeHelpers';
import { getFailurePoints, getEpiloguePoints, SUB_EPILOGUE_POINTS, getDifficultyMultiplier, pointsToGems } from './formulas/pointFormulas';
import { MAX_DIFFICULTY, START_UNLOCKED_DIFFICULTY } from '../config/engine_defaults';
import { EVENT_TYPE, GAME_OVER_REASON } from '../data/constants';
import { getPageDrain, getCheckpointToll } from './soulDrain';

const NOOP = { outcome: 'noop', updates: {} };

function buildGameOver(state, fallback) {
  state = { ...state, difficulty: state.run_difficulty ?? state.difficulty };
  const reason = GAME_OVER_REASON.SOUL_DEPLETED;
  const failure = findBestMatch(state.active_campaign.failure_epilogues, state, reason) ?? fallback?.defaultFailureEpilogue ?? null;
  const score = state.run_score + Math.round(getFailurePoints(failure) * getDifficultyMultiplier(state.difficulty));
  const gems = pointsToGems(score);
  const seen = [...state.seen_epilogues];
  if (failure?.id && !seen.includes(failure.id)) seen.push(failure.id);
  return {
    outcome: 'game_over',
    updates: {
      run_score: score, current_run_gems_earned: gems, gems: state.gems + gems,
      current_failure_epilogue: failure, game_over: { reason, page: state.current_page },
      current_event: null, pending_roll_result: null, current_page_history: [],
      leaderboard: [...state.leaderboard, makeLeaderboardEntry({
        playerName: state.player_name, hostName: state.host_name, difficulty: state.difficulty, pageReached: state.current_page,
        resultType: 'game_over', resultId: failure?.id ?? reason, finalScore: score,
      })],
      seen_epilogues: seen,
    },
  };
}

// Concludes the run: picks the Epilogue and Sub-Epilogues, then banks score, gems and the leaderboard entry.
export function finishRun(state, fallback) {
  state = { ...state, difficulty: state.run_difficulty ?? state.difficulty };
  const campaign = state.active_campaign;
  const ending = findBestMatch(campaign.epilogues, state) ?? fallback?.defaultEpilogue ?? null;
  const subs = findAllMatches(campaign.sub_epilogues ?? [], state);
  const mult = getDifficultyMultiplier(state.difficulty);
  const score = state.run_score + Math.round(getEpiloguePoints(ending) * mult) + Math.round(subs.length * SUB_EPILOGUE_POINTS * mult);
  const gems = pointsToGems(score);
  const seen = [...state.seen_epilogues];
  [ending, ...subs].forEach((e) => { if (e?.id && !seen.includes(e.id)) seen.push(e.id); });
  return {
    current_event: null, pending_roll_result: null, current_page_history: [],
    current_epilogue: ending, current_sub_epilogues: subs,
    current_run_gems_earned: gems, run_score: score, gems: state.gems + gems,
    playthroughs_completed: state.playthroughs_completed + 1,
    lifetime: addFinishedRun(state.lifetime, { score, ...sumRunGains(state.event_history) }),
    leaderboard: [...state.leaderboard, makeLeaderboardEntry({
      playerName: state.player_name, hostName: state.host_name, difficulty: state.difficulty, pageReached: state.current_page,
      resultType: 'ending', resultId: ending?.id ?? null, finalScore: score,
    })],
    unlocked_difficulty: Math.min(MAX_DIFFICULTY, Math.max(state.unlocked_difficulty ?? START_UNLOCKED_DIFFICULTY, state.difficulty + 1)),
    seen_epilogues: seen,
  };
}

export function advancePage(state, pc, fallback) {
  if (state.game_over) return { outcome: 'game_over', updates: {} };
  const ev = state.current_event;
  if (!ev?.answered) return NOOP;

  const campaign = state.active_campaign;
  const history = state.event_history;
  const last = history.length ? history[history.length - 1] : null;

  // ── Node hop (same page) ──
  const source = last?.goto ? findNodeSource(last.id, campaign) : null;
  const nextNode = source?.nodes?.find((n) => n.id === last.goto) ?? null;
  if (nextNode && !nextNode.exit) {
    const hopped = flattenNode(source, nextNode.id, state.world_flags, state.stats, state.soul_essence);
    hopped.text = interpolateText(hopped.text, buildVars(state));
    return { outcome: 'node_hopped', updates: { current_event: hopped, pending_roll_result: null } };
  }

  const prevType = ev.type;
  const prevId = ev.id;
  const resolvedCp = state.run_phases.find((c) => c.id === prevId) ?? null;

  // ── Page counter: hold it while another checkpoint is due on this same page ──
  const done = new Set(history.map((h) => h.id));
  const nextCp = state.run_phases.find((c) => !done.has(c.id));
  const holdPage = !!resolvedCp && !!nextCp && nextCp.page <= state.current_page;
  const newPage = holdPage ? state.current_page : state.current_page + 1;

  // ── Soul drain, then the soul-zero rule (once per page number) ──
  const drain = getCheckpointToll(state, prevType) + (holdPage ? 0 : getPageDrain(state));
  const soul = Math.max(0, state.soul_essence - drain);
  let soulWarning = state.soul_zero_warning;
  if (!holdPage) {
    if (soul <= 0 && state.soul_zero_warning) {
      const over = buildGameOver({ ...state, soul_essence: soul }, fallback);
      return { ...over, updates: { ...over.updates, soul_essence: soul } };
    }
    soulWarning = soul <= 0;
  }

  const cooldowns = { ...state.random_event_cooldowns };
  if (prevType === EVENT_TYPE.RANDOM && prevId) cooldowns[prevId] = state.current_page;

  // Leaving a Tale page: start the Tale cooldown and update chain state.
  const taleUpdates = prevType === EVENT_TYPE.TALE
    ? { tale_cooldown_until: state.current_page + rollTaleCooldown(pc), ...onTalePageEnd(state, prevId, pc) }
    : {};

  return {
    outcome: 'continue',
    updates: {
      current_page: newPage, current_event: null, pending_roll_result: null, current_page_history: [],
      soul_essence: soul, soul_zero_warning: soulWarning,
      random_event_cooldowns: cooldowns,
      ...taleUpdates,
    },
  };
}