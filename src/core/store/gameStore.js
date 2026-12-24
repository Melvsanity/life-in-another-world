// src/core/store/gameStore.js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storageAdapter } from './storageAdapter';
import { createRunState } from './runState';
import { partializeSave, mergeSave } from './saveData';
import { devOverrides } from './devOverrides';
import { rollStats, rollName, rollStartingResources, DEFAULT_PLAYER_NAME } from '../systems/helpers/playerGen';
import { INITIAL_LIFETIME } from '../systems/helpers/lifetimeHelpers';
import { pickIntro, rollPhasePages, buildRunPhases } from '../systems/helpers/phaseHelpers';
import { snapshotNarration } from '../systems/helpers/pageSegments';
import { STORY } from '../data/content_registry';
import { GAME_CONFIG } from '../config/game_config';
import { PACING_CONFIG, STAT_CHECK_CONFIG, STAT_LIMITS, DIFFICULTY_CHECK_MODIFIERS, START_UNLOCKED_DIFFICULTY } from '../config/engine_defaults';
import { advanceEngine } from '../systems/gameEngine';
import { processChoice } from '../systems/choiceProcessor';
import { advancePage as runAdvancePage } from '../systems/pageAdvancer';
import { FALLBACK_CONTENT } from '../../content/fallback_content';

export const SAVE_KEY = GAME_CONFIG.saveKey;

export const useGameStore = create(
  persist(
    (set, get) => ({
      // Navigation (not persisted): 'title' | 'menu' | 'game'
      screen: 'title',
      setScreen: (screen) => set({ screen }),

      // Identity + boot flow (disclaimer -> name -> tagline -> loading -> title)
      player_name: '', name_setup_complete: false, joined_at: null,
      setPlayerName: (raw) => {
        const t = (raw ?? '').trim();
        set({ player_name: t.length ? t.slice(0, 20) : DEFAULT_PLAYER_NAME, name_setup_complete: true, joined_at: get().joined_at ?? new Date().toISOString() });
      },
      disclaimer_accepted: false,
      acceptDisclaimer: () => set({ disclaimer_accepted: true }),
      // One-time tagline after the name step (BootGate). Persisted via PROFILE_KEYS.
      intro_seen: false,
      markIntroSeen: () => set({ intro_seen: true }),

      // Account progression
      playthroughs_completed: 0, lifetime: INITIAL_LIFETIME,
      // Only keys of DIFFICULTY_CHECK_MODIFIERS are valid; anything else is ignored.
      difficulty: 1,
      unlocked_difficulty: START_UNLOCKED_DIFFICULTY,
      setDifficulty: (d) => {
        const n = Number(d);
        if (Object.hasOwn(DIFFICULTY_CHECK_MODIFIERS, n) && n <= get().unlocked_difficulty) set({ difficulty: n });
      },
      leaderboard: [], seen_random_events: [], seen_tales: [], seen_epilogues: [],

      // Preferences
      animations_enabled: true, setAnimationsEnabled: (v) => set({ animations_enabled: v }),
      text_speed: 'normal', setTextSpeed: (id) => { if (['slow', 'normal', 'fast'].includes(id)) set({ text_speed: id }); },
      font_size: 13, setFontSize: (px) => set({ font_size: Math.max(10, Math.min(20, Math.round(px))) }),

      // Anthology: only PURCHASES are stored. Owned = owned_by_default || purchased.
      gems: 300,
      purchased_tales: [],
      buyTale: (id) => {
        const { gems, purchased_tales } = get();
        const t = STORY.tales.find((x) => x.id === id);
        if (!t || t.owned_by_default || purchased_tales.includes(id) || t.price == null || gems < t.price) return false;
        set({ gems: gems - t.price, purchased_tales: [...purchased_tales, id] });
        return true;
      },

      // Owned tales the player has taken out of the run pool (head ids only). Everything else is included.
      disabled_tales: [],
      toggleTale: (id) => {
        if (!STORY.tales.some((t) => t.id === id && !t.chain_head)) return;
        const { disabled_tales } = get();
        set({ disabled_tales: disabled_tales.includes(id) ? disabled_tales.filter((x) => x !== id) : [...disabled_tales, id] });
      },

      ...createRunState(),

      // Picks the intro, rolls checkpoint pages, then shows the loading screen. The first event is scheduled
      // by finishLoading() when the loading screen ends.
      startRun: () => {
        const forced = devOverrides.intro?.(); // dev can force an intro; null = random
        const intro = STORY.intros.find((i) => i.id === forced) ?? pickIntro(STORY);
        const pages = rollPhasePages(STORY);
        const start = rollStartingResources(STORY);
        set({
          ...createRunState(),
          intro_id: intro.id, phase_pages: pages, run_phases: buildRunPhases(STORY, intro.id, pages), run_loading: true,
          active_campaign: STORY, host_name: rollName(), stats: rollStats(),
          gold: start.gold, soul_essence: start.soul, screen: 'game',
          run_difficulty: get().difficulty,
        });
        return true;
      },
      finishLoading: () => {
        if (!get().run_loading) return;
        set({ run_loading: false });
        get()._advanceEngine();
      },
      // Leave a run (abandoned, finished or game over).
      exitRun: () => set({ ...createRunState(), screen: 'menu' }),
      resumeRun: () => { const s = get(); if (s.active_campaign && (s.current_event || s.pending_stat_points > 0)) set({ screen: 'game' }); },

      // Held while level-up points are unspent (LevelUpModal calls applyLevelUp).
      // Also a no-op if the run was left before a deferred call (setTimeout) fires.
      _advanceEngine: () => {
        const s = get();
        if (s.screen !== 'game' || !s.active_campaign) return;
        if (s.pending_stat_points > 0) return;
        const updates = advanceEngine(s, PACING_CONFIG, FALLBACK_CONTENT);
        if (updates) set(updates);
      },

      // Resolves the choice (cost, roll, deltas); does not advance the page. Unaffordable choices are ignored.
      makeChoice: (i) => {
        const state = get();
        const { mode, fixed } = devOverrides.roll();
        const r = processChoice(state, i, { ...STAT_CHECK_CONFIG }, mode, fixed);
        if (!r) return;
        set({
          ...r.updates,
          pending_roll_result: r.rollResult,
          event_history: [...state.event_history, r.historyEntry],
          current_page_history: [...state.current_page_history, { ...r.historyEntry, ...snapshotNarration(state.current_event) }],
        });
      },

      advancePage: () => {
        const result = runAdvancePage(get(), PACING_CONFIG, FALLBACK_CONTENT);
        set(result.updates);
        if (result.outcome === 'continue') setTimeout(() => get()._advanceEngine(), 0);
      },

      // deltas: { str: 1, int: 0, ... }. Whole, non-negative, known stats, none past the cap,
      // summing to the pending points (or to the room left under the cap, if that is smaller).
      applyLevelUp: (deltas) => {
        const s = get();
        if (s.pending_stat_points <= 0 || !deltas) return;
        const room = Object.values(s.stats).reduce((a, v) => a + Math.max(0, STAT_LIMITS.max - v), 0);
        let total = 0;
        for (const [k, v] of Object.entries(deltas)) {
          if (!(k in s.stats) || !Number.isInteger(v) || v < 0) return;
          if (v > 0 && s.stats[k] + v > STAT_LIMITS.max) return;
          total += v;
        }
        if (total !== Math.min(s.pending_stat_points, room)) return;
        const stats = { ...s.stats };
        for (const [k, v] of Object.entries(deltas)) stats[k] += v;
        set({ stats, pending_stat_points: 0 });
        setTimeout(() => get()._advanceEngine(), 0);
      },

      // Also clears the session flag so a wiped profile replays the loading screen.
      clearSaveData: () => {
        storageAdapter.removeItem(SAVE_KEY);
        try { sessionStorage.removeItem(`${SAVE_KEY}_intro_seen`); } catch { /* storage unavailable */ }
        window.location.reload();
      },
    }),
    {
      name: SAVE_KEY,
      storage: createJSONStorage(() => storageAdapter),
      partialize: partializeSave,
      merge: mergeSave, // also drops purchased ids that no longer exist and fixes a bad difficulty
    }
  )
);