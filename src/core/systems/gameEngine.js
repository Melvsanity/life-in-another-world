// src/core/systems/gameEngine.js
import { resolveNextEvent } from './eventScheduler';
import { buildRuntimeEvent } from './eventPresenter';
import { auditChains } from './taleTracker';

// Schedules the next event. Does nothing while the run is over or a page is still showing
// (current_event is null only between advancePage and the next event).
// Before scheduling, broken chains are closed and reported (taleTracker.auditChains), so a chain that can no longer
// continue can never hold the run open forever.
export function advanceEngine(state, pacingConfig, fallback) {
  if (state.game_over || state.current_epilogue || state.current_failure_epilogue) return null;
  if (state.current_event) return null;

  const audit = auditChains(state, pacingConfig);
  audit.errors.forEach((msg) => console.error(`[chains] ${msg}`));
  const current = audit.patch ? { ...state, ...audit.patch } : state;

  const scheduled = resolveNextEvent(current, pacingConfig, fallback);
  if (!scheduled?.event) return audit.patch;
  return { ...(audit.patch ?? {}), current_event: buildRuntimeEvent(scheduled, current, fallback), pending_roll_result: null };
}