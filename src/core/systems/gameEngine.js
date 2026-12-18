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

  const updates = { current_event: buildRuntimeEvent(scheduled, state, fallback), pending_roll_result: null };
  if (updates.current_event.arc_id) updates.active_arc = updates.current_event.arc_id;

  if (scheduled.arcLosers?.length) {
    updates.arc_cooldowns = { ...state.arc_cooldowns };
    scheduled.arcLosers.forEach((id) => { updates.arc_cooldowns[id] = state.current_page; });
  }
  if (scheduled.arcGateMetPatches?.length) {
    updates.arc_states = { ...state.arc_states };
    scheduled.arcGateMetPatches.forEach(({ arc_id, page }) => {
      updates.arc_states[arc_id] = { ...(updates.arc_states[arc_id] ?? {}), gate_met_page: page };
    });
  }
  return updates;
}