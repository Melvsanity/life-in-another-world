// src/core/store/saveData.js
import { STORY } from '../data/content_registry';
import { INITIAL_RUN_STATE } from './runState';
import { buildRunPhases } from '../systems/helpers/phaseHelpers';
import { DIFFICULTY_CHECK_MODIFIERS, MAX_DIFFICULTY, START_UNLOCKED_DIFFICULTY } from '../config/engine_defaults';

const PROFILE_KEYS = [
  'player_name', 'name_setup_complete', 'joined_at', 'disclaimer_accepted', 'intro_seen',
  'playthroughs_completed', 'lifetime', 'difficulty',
  'animations_enabled', 'text_speed', 'font_size',
  'leaderboard', 'seen_random_events', 'seen_tales', 'seen_epilogues',
  'purchased_tales', 'disabled_tales', 'gems', 'unlocked_difficulty',
];
// The story object is large and content can change, so it is never saved; it is re-attached on load.
const RUN_KEYS = Object.keys(INITIAL_RUN_STATE).filter((k) => k !== 'active_campaign' && k !== 'run_phases');

const isResumable = (s) =>
  Boolean(s.active_campaign && (s.current_event || s.pending_stat_points > 0) && !s.game_over && !s.current_epilogue);

const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));

export function partializeSave(state) {
  return { ...pick(state, PROFILE_KEYS), run: isResumable(state) ? pick(state, RUN_KEYS) : null };
}

export function mergeSave(persisted, current) {
  const { run, ...profile } = persisted ?? {};
  const merged = { ...current, ...profile };
  
  // Old saves called the seen list `seen_endings`.
  if (profile.seen_epilogues == null && Array.isArray(persisted?.seen_endings)) merged.seen_epilogues = persisted.seen_endings;

  // A bad saved difficulty would break check probabilities; fall back to the default.
  if (!Object.hasOwn(DIFFICULTY_CHECK_MODIFIERS, merged.difficulty)) merged.difficulty = 1;

  // Drop purchased ids that no longer exist in the current content.
  const taleIds = new Set(STORY.tales.map((t) => t.id));
  merged.purchased_tales = (merged.purchased_tales ?? []).filter((id) => taleIds.has(id));
  merged.disabled_tales = (merged.disabled_tales ?? []).filter((id) => taleIds.has(id));

  // Older saves have no unlock field, so also count the endings already on the leaderboard.
  const beaten = (merged.leaderboard ?? []).filter((e) => e.result_type === 'ending').map((e) => Number(e.difficulty) + 1);
  merged.unlocked_difficulty = Math.min(MAX_DIFFICULTY, Math.max(START_UNLOCKED_DIFFICULTY, profile.unlocked_difficulty ?? 0, ...beaten));
  merged.difficulty = Math.min(merged.difficulty, merged.unlocked_difficulty);

  // Restore the run only if its intro still exists and the phases rebuild cleanly.
  // Otherwise keep the profile and drop just the run, so a stale save can't brick boot.
  if (run && typeof run === 'object' && STORY.intros.some((i) => i.id === run.intro_id)) {
    try {
      const run_phases = buildRunPhases(STORY, run.intro_id, run.phase_pages);
      Object.assign(merged, run, { active_campaign: STORY, run_phases, run_loading: false, screen: 'game' });
    } catch (err) {
      console.warn('Discarded unreadable saved run:', err);
    }
  }

  return merged;
}