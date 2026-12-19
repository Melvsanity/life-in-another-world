// src/core/systems/gameEngine.js
import { resolveNextEvent } from './eventScheduler';
import { buildRuntimeEvent } from './eventPresenter';

// Schedules the next event. Does nothing while the run is over or a page is still showing
// (current_event is null only between advancePage and the next event).
export function advanceEngine(state, pacingConfig, fallback) {
  if (state.game_over || state.current_ending || state.current_failure_ending) return null;
  if (state.current_event) return null;
  const scheduled = resolveNextEvent(state, pacingConfig, fallback);
  if (!scheduled?.event) return null;
  return { current_event: buildRuntimeEvent(scheduled, state, fallback), pending_roll_result: null };
}