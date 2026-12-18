// src/dev/adapter.js
// The ONLY file in dev/ that talks to the game store. Tabs call these hooks/actions; rules (clamps) live here.
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '../core/store/gameStore';
import { devOverrides } from '../core/store/devOverrides';
import { useDevStore } from './devStore';

import { buildRuntimeEvent } from '../core/systems/eventPresenter';
import { FALLBACK_CONTENT } from '../content/fallback_content';
import { INITIAL_RUN_STATE } from '../core/store/runState';
import { STORY, CG_MANIFEST } from '../core/data/content_registry';
import { makeLeaderboardEntry } from '../core/systems/queries/leaderboardQueries';
import { getAllEndings } from '../core/systems/queries/endingQueries';
import { isOwned, getTaleCards } from '../core/systems/queries/anthologyQueries';
import { applyExp, expToNext } from '../core/systems/formulas/levelFormulas';
import { LEVEL_CONFIG, STAT_LIMITS, DIFFICULTY_CHECK_MODIFIERS } from '../core/config/engine_defaults';
import { CHECKPOINT_TYPES } from '../core/data/constants';
import { rollName } from '../core/systems/helpers/playerGen';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const get = () => useGameStore.getState();
const patch = (p) => useGameStore.setState(p);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

// Ids of everything the Codex can show.
const allEndingIds = () => getAllEndings().map((e) => e.id);

// A leaderboard entry shaped like the real ones pageAdvancer writes: ~75% reach an ending,
// the rest are Soul-depleted game overs.
function makeDummyEntry() {
  const s = get();
  let pageReached, resultType, resultId, finalScore;
  if (STORY.endings.length && Math.random() < 0.75) {
    pageReached = STORY.total_pages;
    resultType = 'ending';
    resultId = pick(STORY.endings).id;
    finalScore = randInt(800, 3200);
  } else {
    pageReached = randInt(10, STORY.total_pages - 10);
    resultType = 'game_over';
    resultId = STORY.failure_endings[0]?.id ?? 'soul_depleted';
    finalScore = randInt(100, 700);
  }
  return makeLeaderboardEntry({
    playerName: s.player_name, hostName: rollName(), difficulty: pick(Object.keys(DIFFICULTY_CHECK_MODIFIERS).map(Number)),
    pageReached, resultType, resultId, finalScore,
  });
}

// An intro / checkpoint / endpoint is the current event.
const onPhase = (s) => {
  const e = s.current_event;
  if (!e) return false;
  return CHECKPOINT_TYPES.has(e.type) || (s.run_phases ?? []).some((p) => p.id === e.id);
};
// Jumping pages / forcing events is blocked in these states.
const isLocked = (s) => Boolean(s.game_over || s.current_ending || s.run_loading || onPhase(s));

// registerHooks
export function registerHooks() {
  devOverrides.roll = () => {
    const { rollMode, fixedRoll } = useDevStore.getState();
    return { mode: rollMode, fixed: fixedRoll };
  };
  devOverrides.intro = () => useDevStore.getState().forcedIntroId;
}

// unregisterHooks
export function unregisterHooks() {
  devOverrides.roll = () => ({ mode: 'off', fixed: 10 });
  devOverrides.intro = () => null;
}

// ── Read: game state → plain view model ──
export function useRunSnapshot() {
  return useGameStore(
    useShallow((s) => ({
      screen: s.screen, inRun: s.screen === 'game',
      page: s.current_page, gold: s.gold, soul: s.soul_essence, score: s.run_score, stats: s.stats,
      level: s.level, exp: s.exp,
    }))
  );
}

export function useJumpInfo() {
  return useGameStore(
    useShallow((s) => ({
      page: s.current_page,
      totalPages: s.active_campaign?.total_pages ?? 1,
      activeArc: s.active_arc,
      pacing: s.pacing,
      soulWarning: s.soul_zero_warning,
      introId: s.intro_id,
      busy: isLocked(s),
      atPhase: onPhase(s),
    }))
  );
}

export const useRunPhases = () => useGameStore((s) => s.run_phases);
export const useActiveCampaign = () => useGameStore((s) => s.active_campaign);
export const useFlags = () => useGameStore((s) => s.world_flags);

export function useProgress() {
  return useGameStore(
    useShallow((s) => {
      const tales = getTaleCards(STORY);
      return {
        gems: s.gems,
        cgUnlocked: s.cg_collection?.unlocked?.length ?? 0, cgTotal: CG_MANIFEST.length,
        leaderboard: s.leaderboard.length,
        endings: s.seen_endings.length, totalEndings: allEndingIds().length,
        ownedTales: tales.filter((t) => isOwned(t, s.purchased_tales)).length, totalTales: tales.length,
        ownedArcs: STORY.arcs.filter((a) => isOwned(a, s.purchased_arcs)).length, totalArcs: STORY.arcs.length,
      };
    })
  );
}

// Every event the run can show, grouped for the picker. Phases come from THIS run (rolled pages).
export function listEvents() {
  const s = get();
  const c = s.active_campaign;
  if (!c) return [];
  const out = [];
  (s.run_phases ?? []).forEach((e) => out.push({ key: `ph:${e.id}`, group: 'Phases', label: `${e.id} (p${e.page})`, event: e }));
  (c.random_events ?? []).forEach((e) => out.push({ key: `re:${e.id}`, group: 'Random', label: e.id, event: e }));
  (c.tales ?? []).forEach((e) => out.push({ key: `tl:${e.id}`, group: 'Tale', label: e.id, event: e }));
  (c.arcs ?? []).forEach((arc) =>
    (arc.chapter_content ?? []).forEach((ch, i) =>
      out.push({ key: `ar:${arc.id}:${i}`, group: 'Arc chapters', label: `${arc.id} ch${i + 1}`, event: ch, arcId: arc.id })
    )
  );
  return out;
}

// State patch shared by jumpToPage and firePhase. `skipped` are the phases counted as already done.
function pagePatch(s, page, skipped) {
  const phaseIds = new Set((s.run_phases ?? []).map((p) => p.id));
  // Phases not skipped are removed from history so they can fire again on their rolled pages.
  const kept = s.event_history.filter((h) => !phaseIds.has(h.id));
  const marked = skipped.map((p) => ({ id: p.id, node_id: null, type: p.type, goto: null, is_terminal: true, dev_skipped: true }));
  return {
    current_page: page,
    event_history: [...kept, ...marked],
    current_event: null, current_page_history: [], pending_roll_result: null,
    pacing: { ...INITIAL_RUN_STATE.pacing }, active_arc: null, soul_zero_warning: false,
  };
}

// ── Write ──
export const devActions = {
  // Cheats
  setStat: (key, v) => patch({ stats: { ...get().stats, [key]: clamp(v, STAT_LIMITS.min, STAT_LIMITS.max) } }),
  setGold: (v) => patch({ gold: Math.max(0, v) }),
  setSoul: (v) => patch({ soul_essence: Math.max(0, v) }),
  setScore: (v) => patch({ run_score: Math.max(0, v) }),
  // The level-up modal appears between pages (when no event is on screen).
  addExp: (n) => {
    const s = get();
    if (s.level >= LEVEL_CONFIG.maxLevel) return;
    const lv = applyExp(s.level, s.exp, n, LEVEL_CONFIG);
    patch({ level: lv.level, exp: lv.exp, pending_stat_points: s.pending_stat_points + lv.points });
  },
  levelUp: () => {
    const s = get();
    if (s.level >= LEVEL_CONFIG.maxLevel) return;
    devActions.addExp(expToNext(s.level, LEVEL_CONFIG) - s.exp);
  },

  // Timeline
  jumpToPage: (target) => {
    const s = get();
    const c = s.active_campaign;
    if (!c || isLocked(s) || !Number.isFinite(target)) return;
    const page = clamp(Math.round(target), 1, c.total_pages);
    const skipped = (s.run_phases ?? []).filter((p) => p.page < page);
    patch(pagePatch(s, page, skipped));
    get()._advanceEngine();
  },

  // Fires one timeline phase: moves to its rolled page, marks earlier phases done, shows it directly.
  firePhase: (entry) => {
    const s = get();
    const c = s.active_campaign;
    if (!c || isLocked(s)) return;
    const phases = s.run_phases ?? [];
    const idx = phases.findIndex((p) => p.id === entry.event.id);
    if (idx < 0) return;
    const page = clamp(Math.round(entry.event.page), 1, c.total_pages);
    // Everything before it in story order, or on an earlier page, counts as done.
    const skipped = phases.filter((p, i) => i < idx || p.page < page);
    const base = pagePatch(s, page, skipped);
    const runtime = buildRuntimeEvent(
      { event: entry.event, isStubChapter: false, arcId: null },
      { ...s, ...base },
      FALLBACK_CONTENT
    );
    patch({ ...base, current_event: runtime });
  },

  forceEvent: (entry) => {
    const s = get();
    if (!s.active_campaign || isLocked(s)) return;
    const runtime = buildRuntimeEvent({ event: entry.event, isStubChapter: !!entry.event.stub, arcId: entry.arcId ?? null }, s, FALLBACK_CONTENT);
    patch({
      current_event: runtime, pending_roll_result: null, current_page_history: [],
      ...(runtime.arc_id ? { active_arc: runtime.arc_id } : {}),
    });
  },

  // Flags
  addFlag: (name) => {
    const flags = get().world_flags;
    if (!name || flags.includes(name)) return;
    patch({ world_flags: [...flags, name] });
  },
  removeFlag: (name) => patch({ world_flags: get().world_flags.filter((f) => f !== name) }),

  // Progress (menu)
  setGems: (v) => patch({ gems: Math.max(0, v) }),
  unlockAllContent: () =>
    patch({
      purchased_tales: getTaleCards(STORY).filter((t) => !t.owned_by_default).map((t) => t.id),
      purchased_arcs: STORY.arcs.filter((a) => !a.owned_by_default).map((a) => a.id),
    }),
  resetAnthology: () => patch({ purchased_tales: [], purchased_arcs: [] }),
  unlockAllCgs: () => patch({ cg_collection: { ...get().cg_collection, unlocked: CG_MANIFEST.map((c) => c.id) } }),
  clearCgs: () => patch({ cg_collection: { ...get().cg_collection, unlocked: [] } }),
  addDummyRuns: (n = 1) => patch({ leaderboard: [...get().leaderboard, ...Array.from({ length: n }, makeDummyEntry)] }),
  clearLeaderboard: () => patch({ leaderboard: [] }),
  unlockAllEndings: () => patch({ seen_endings: allEndingIds() }),
  clearSeen: () => patch({ seen_endings: [], seen_random_events: [], seen_tales: [] }),
};