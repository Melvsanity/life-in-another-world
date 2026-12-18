// src/core/systems/pageAdvancer.js
// Pure. Returns { outcome, updates }. outcome: 'node_hopped' | 'continue' | 'ending' | 'game_over' | 'noop'.
// 'noop' = nothing to advance (no page showing, or the page isn't answered yet); updates is {}.
//
// Rules:
//  - A page can only be advanced after it was answered (current_event.answered, set by processChoice).
//    A page with no choices has no Continue button; that is an authoring error (storyValidation warns).
//  - Checkpoints are plain narrative pages (costs live on choices). Several can share one page:
//    the page number is held while another unresolved checkpoint is due on the same page.
//  - Soul Essence 0: leaving a page at 0 sets soul_zero_warning. Leaving the NEXT page still at 0 = game over.
//    The Endpoint page never game-overs; the ending is chosen from gold/soul.
import { findNodeSource, findOwningArcId, flattenNode } from './helpers/eventHelpers';
import { buildVars, interpolateText } from './helpers/textHelpers';
import { findBestMatch, findAllMatches } from './endingMatcher';
import { makeLeaderboardEntry } from './queries/leaderboardQueries';
import { addFinishedRun, sumRunGains } from './helpers/lifetimeHelpers';
import { getFailurePoints, getEndingPoints, EPILOGUE_POINTS, getDifficultyMultiplier, pointsToGems } from './formulas/pointFormulas';
import { EVENT_TYPE, GAME_OVER_REASON } from '../data/constants';

const NOOP = { outcome: 'noop', updates: {} };

function buildGameOver(state, fallback) {
  const reason = GAME_OVER_REASON.SOUL_DEPLETED;
  const failure = findBestMatch(state.active_campaign.failure_endings, state, reason) ?? fallback?.defaultFailureEnding ?? null;
  const score = state.run_score + Math.round(getFailurePoints(failure) * getDifficultyMultiplier(state.difficulty));
  const gems = pointsToGems(score);
  const seen = [...state.seen_endings];
  if (failure?.id && !seen.includes(failure.id)) seen.push(failure.id);
  return {
    outcome: 'game_over',
    updates: {
      run_score: score, current_run_gems_earned: gems, gems: state.gems + gems,
      current_failure_ending: failure, game_over: { reason, page: state.current_page },
      current_event: null, pending_roll_result: null, current_page_history: [],
      leaderboard: [...state.leaderboard, makeLeaderboardEntry({
        playerName: state.player_name, hostName: state.host_name, difficulty: state.difficulty, pageReached: state.current_page,
        resultType: 'game_over', resultId: failure?.id ?? reason, finalScore: score,
      })],
      seen_endings: seen,
    },
  };
}

export function advancePage(state, pc, fallback) {
  if (state.game_over) return { outcome: 'game_over', updates: {} };
  // Ignore advances with no page showing, or on a page that hasn't been answered yet.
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
    // Keep the arc info that eventPresenter put on the first node.
    if (ev.arc_id != null) {
      hopped.arc_id = ev.arc_id;
      hopped.chapter = ev.chapter;
      hopped.auto_chapter_complete = ev.auto_chapter_complete;
    }
    return { outcome: 'node_hopped', updates: { current_event: hopped, pending_roll_result: null } };
  }

  // ── Arc tracking ──
  const sourceArcId = last ? findOwningArcId(last.id, campaign) : null;
  const autoComplete = !!ev.auto_chapter_complete;
  let activeArc = state.active_arc;
  let arcStates = null;
  let arcCooldownUntil = state.arc_global_cooldown_until;
  if (last && sourceArcId && (last.chapter_complete || last.arc_complete || last.arc_end || autoComplete)) {
    const prev = state.arc_states[sourceArcId] ?? {};
    const done = last.arc_complete || last.arc_end;
    arcStates = {
      ...state.arc_states,
      [sourceArcId]: {
        ...prev, unlocked: true, unlock_page: prev.unlock_page ?? state.current_page,
        current_chapter: done ? prev.current_chapter ?? 0 : (prev.current_chapter ?? 0) + 1,
        last_chapter_end_page: state.current_page, completed: !!last.arc_complete, abandoned: !!last.arc_end,
      },
    };
    activeArc = done ? null : sourceArcId;
    if (done) arcCooldownUntil = state.current_page + pc.arcGlobalCooldownPages;
  }
  const arcPatch = {
    active_arc: activeArc, arc_global_cooldown_until: arcCooldownUntil,
    ...(arcStates ? { arc_states: arcStates } : {}),
  };

  const prevType = ev.type;
  const prevId = ev.id;
  const resolvedCp = state.run_phases.find((c) => c.id === prevId) ?? null;

  // ── Endpoint: ending chosen from gold / soul / flags / stats ──
  if (resolvedCp?.type === EVENT_TYPE.ENDPOINT) {
    const ending = findBestMatch(campaign.endings, state) ?? fallback?.defaultEnding ?? null;
    const subs = findAllMatches(campaign.epilogues ?? [], state);
    const mult = getDifficultyMultiplier(state.difficulty);
    const score = state.run_score + Math.round(getEndingPoints(ending) * mult) + Math.round(subs.length * EPILOGUE_POINTS * mult);
    const gems = pointsToGems(score);
    const seen = [...state.seen_endings];
    [ending, ...subs].forEach((e) => { if (e?.id && !seen.includes(e.id)) seen.push(e.id); });
    return {
      outcome: 'ending',
      updates: {
        current_event: null, pending_roll_result: null, current_page_history: [],
        current_ending: ending, current_epilogues: subs,
        current_run_gems_earned: gems, run_score: score, gems: state.gems + gems,
        playthroughs_completed: state.playthroughs_completed + 1,
        lifetime: addFinishedRun(state.lifetime, { score, ...sumRunGains(history) }),
        leaderboard: [...state.leaderboard, makeLeaderboardEntry({
          playerName: state.player_name, hostName: state.host_name, difficulty: state.difficulty, pageReached: state.current_page,
          resultType: 'ending', resultId: ending?.id ?? null, finalScore: score,
        })],
        seen_endings: seen, ...arcPatch,
      },
    };
  }

  // ── Soul-zero rule ──
  let soulWarning = false;
  if (state.soul_essence <= 0) {
    if (state.soul_zero_warning) return buildGameOver(state, fallback);
    soulWarning = true;
  }

  // ── Page counter: hold it while another checkpoint is due on this same page ──
  const done = new Set(history.map((h) => h.id));
  const nextCp = state.run_phases.find((c) => !done.has(c.id));
  const holdPage = !!resolvedCp && !!nextCp && nextCp.page <= state.current_page;
  const newPage = holdPage ? state.current_page : state.current_page + 1;

  const isRandom = prevType === EVENT_TYPE.RANDOM;
  const isTale = prevType === EVENT_TYPE.TALE;
  const cooldowns = { ...state.random_event_cooldowns };
  if (isRandom && prevId) cooldowns[prevId] = state.current_page;

  return {
    outcome: 'continue',
    updates: {
      current_page: newPage, current_event: null, pending_roll_result: null, current_page_history: [],
      soul_zero_warning: soulWarning,
      pacing: {
        consecutive_random_events: isRandom ? state.pacing.consecutive_random_events + 1 : 0,
        consecutive_tales: isTale ? state.pacing.consecutive_tales + 1 : 0,
      },
      random_event_cooldowns: cooldowns,
      ...arcPatch,
    },
  };
}