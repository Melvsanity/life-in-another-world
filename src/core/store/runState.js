// src/core/store/runState.js
// Per-run state. Resets on startRun() / exitRun().
export const INITIAL_RUN_STATE = {
  current_page: 1,
  intro_id: null,       // which intro variation this run uses
  phase_pages: {},      // rolled page for each checkpoint/endpoint (saved with the run)
  run_phases: [],       // derived from the two fields above; rebuilt on resume, never saved
  run_loading: false,   // true while the loading screen plays after Start Run
  host_name: '', // random per run (rollName); the profile name is player_name
  active_campaign: null,

  stats: { cha: 2, str: 2, int: 2, vit: 2 }, // overwritten by rollStats()
  gold: 50,
  soul_essence: 0,
  soul_zero_warning: false, // true = Soul was 0 when the last page ended; 0 again next page = game over
  level: 1,
  exp: 0,
  pending_stat_points: 0,
  // integrity: 0, // morality system deferred. Re-add here (-100..+100) when it returns.

  world_flags: [],
  random_event_cooldowns: {},
  tale_cooldown_until: 0, // page from which a Tale can be rolled again (PACING_CONFIG.taleCooldown)

  // Chained Tales. chains[id] = { status: 'active' | 'done' | 'failed', started_page, last_page, ended_page, blocked_since?, fail_reason? }.
  // chain_batch = ids of the chains triggered in the current batch (PACING_CONFIG.maxChainBatch).
  chains: {},
  chain_batch: [],

  current_event: null,
  event_history: [],
  current_page_history: [],
  pending_roll_result: null,

  game_over: null,
  current_epilogue: null,
  current_sub_epilogues: [],
  current_failure_epilogue: null,
  current_run_gems_earned: 0,

  run_difficulty: null,
  run_score: 0,
};

// Always spread this, never INITIAL_RUN_STATE directly: each run gets its own nested objects.
export const createRunState = () => structuredClone(INITIAL_RUN_STATE);