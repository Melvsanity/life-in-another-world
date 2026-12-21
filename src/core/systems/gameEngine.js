// src/core/systems/gameEngine.js
import { resolveNextEvent } from './eventScheduler';
import { buildRuntimeEvent } from './eventPresenter';
import { auditChains } from './taleTracker';
import { finishRun } from './pageAdvancer';
import { EVENT_TYPE } from '../data/constants';

// Schedules the next event, or concludes the run when the Endpoint is due. Does nothing while the run is over or a page
// is still showing (current_event is null only between advancePage and the next event).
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
  // The Endpoint is never shown as a page: reaching it concludes the run and the Epilogue takes its place.
  if (scheduled.event.type === EVENT_TYPE.ENDPOINT) return { ...(audit.patch ?? {}), ...finishRun(current, fallback) };
  return { ...(audit.patch ?? {}), current_event: buildRuntimeEvent(scheduled, current, fallback), pending_roll_result: null };
}