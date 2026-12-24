// src/core/config/engine_defaults.js
// Engine tuning. Stat buffs (INT/CHA/VIT/STR multipliers) were removed: stats only drive checks and gates.
export const STAT_BASE_CONFIG = { intercept: 40, rate: 2, softCap: 80, hardCap: 20, overcapStep: 5, overcapRate: 1 };
export const DC_MODIFIERS = { easy: 0.15, medium: 0, hard: -0.2 };
export const EVENT_TYPE_MODIFIERS = {
  random_event: 0.05, tale: 0,
  main_intro: 0.05, main_checkpoint: 0, main_endpoint: -0.1,
};
export const DIFFICULTY_CHECK_MODIFIERS = { 1: 0, 2: -0.05, 3: -0.1, 4: -0.15, 5: -0.2 };
export const MAX_DIFFICULTY = 5;
export const START_UNLOCKED_DIFFICULTY = 2; // set to 1 if only Easy should be open

// Soul drain per difficulty. late_from: progress above this is "late".
// page: [rate at phase start, rate at phase end]. toll: extra cost per checkpoint.
export const SOUL_DRAIN = {
  1: { late_from: 0.6, page: { early: [0, 0], late: [0, 0] }, toll: { early: 0, late: 0 } },
  2: { late_from: 0.4, page: { early: [0, 0], late: [0, 0] }, toll: { early: 0, late: 0 } },
  3: { late_from: 0.4, page: { early: [0.5, 0.5], late: [0.5, 0.5] }, toll: { early: 0, late: 0 } },
  4: { late_from: 0.3, page: { early: [1, 1], late: [1, 1] }, toll: { early: 0, late: 0 } },
  5: { late_from: 0.3, page: { early: [2, 2], late: [2, 2] }, toll: { early: 0, late: 0 } },
};

export const STAT_CHECK_CONFIG = {
  statBase: STAT_BASE_CONFIG,
  dcModifiers: DC_MODIFIERS,
  eventTypeModifiers: EVENT_TYPE_MODIFIERS,
  difficultyModifiers: DIFFICULTY_CHECK_MODIFIERS,
  pageScaleMaxPenalty: -0.08,
  probCeiling: 0.9,
  probFloorDefault: 0.05,
};

export const PACING_CONFIG = {
  randomEventCooldown: 6,

  // Event mix by phase (story/world.js PHASES: early / late, as fractions of total_pages). Each page, one
  // bucket is rolled by these shares: 'tale' plus one bucket per random category (danger, one_time, filler, rumor).
  // Shares need not sum to 100: empty buckets are dropped and the rest are rescaled. Discovery is NOT here: it has
  // its own lane (discoveryLane below). Near a phase boundary the two phases' shares are blended (phaseBlend).
  // PLACEHOLDERS: tune with tools/smoke.mjs.
  phaseShares: {
    default: { tale: 18, danger: 14, one_time: 22, filler: 36, rumor: 10 },
    early:   { tale: 18, danger: 12, one_time: 22, filler: 38, rumor: 10 },
    late:    { tale: 25, danger: 25, one_time: 12, filler: 28, rumor: 10 },
  },
  // Width of the blend band around each phase boundary, as a fraction of total_pages (0.1 = 10% of the run,
  // centered on the boundary). Shares and the reward multiplier change gradually across it. 0 = hard edge.
  phaseBlend: 0.1,
  // When a bucket holds both location events and generic ones, this % of draws go to a location event.
  locationShare: 60,

  // Discovery lane. Each eligible discovery event has a chance per page of
  //   p = min(cap, base + step * age)   (age = pages since its window opened; all values are 0..1)
  // and the lane fires with probability 1 - product(1 - p) over the eligible events. gapPages = minimum pages
  // between two discoveries. An undiscovered location may never appear in a run (by design). PLACEHOLDERS.
  discoveryLane: { base: 0.02, step: 0.02, cap: 0.5, gapPages: 5 },

  // Tales. After a Tale event ends, no Tale (standalone, chain entry or continuation) can be rolled for a random number of
  // pages in [min, max] (set both equal for a fixed gap). The cooldown only decides WHEN tales may join the roll again:
  // it never forces one and never cancels or expires an active chain.
  taleCooldown: { min: 3, max: 5 },
  // Chained Tales. maxChainBatch = how many DIFFERENT chains may be triggered before new entries are blocked. The counter
  // resets when the batch is full and every chain in it has concluded. chainEntryLimit = the fraction of total_pages by which
  // a chain entry must stop being eligible (authored with gate.page; the validator checks it). chainStallPages = how many pages in
  // a row an active chain may have NO event that could be rolled (every remaining gate unmet) before it is closed as failed and
  // reported (safeguard against endless runs). A chain that is only waiting for the roll is never closed.
  maxChainBatch: 3,
  chainContinuationWeight: 8, // Roll weight of a chain's acts 2+ against other eligible tales (which weigh 1). An authored `weight` wins.
  chainEntryLimit: 0.9,
  chainStallPages: 30,
};

export const LEVEL_CONFIG = {
  startLevel: 1, maxLevel: 99, expBase: 10, expStep: 5, pointsPerLevel: 4,
  exp: { statCheckPass: 1 },
};

// Reward tiers for content. An outcome may write `exp: 'small'` or `soul_delta: '-medium'` (a leading minus
// negates it); story_builder replaces the name with the number below, so the engine only ever sees numbers.
// Raw numbers are always allowed (and never scale with progression). Gold tiers are for GLOBAL events (no phase) whose gold
// should grow with progression ('small' = 10 g, 'medium' = 30 g, 'large' = 80 g before scaling). Events written for one phase
// use raw gold from real item prices instead, and a `cost` is always raw.
// PLACEHOLDERS: tune after the events exist (and calibrate LEVEL_CONFIG against the smoke test).
export const REWARD_TIERS = {
  exp: { small: 1, medium: 2, large: 5 },
  soul: { small: 5, medium: 10, large: 20 },
  gold: { small: 10, medium: 30, large: 80 },
};

// Progression scaling for TIERED rewards only (soul_delta / exp / gold_delta written as tier names). The multiplier for a phase
// applies on top of the tier number, blended across boundaries by PACING_CONFIG.phaseBlend. Rewards and penalties
// scale together. Raw numbers, costs, refunds and stat deltas never scale. PLACEHOLDERS: tune with tools/smoke.mjs.
export const REWARD_SCALE = { early: 1, late: 1.75 };

// Hard bounds for a single stat (applyLevelUp clamps to these).
export const STAT_LIMITS = { min: 2, max: 50 };

// Per-run stat roll for a new host (playerGen.rollStats).
export const STAT_ROLL = { min: 5, max: 10 };
// Used only if the story object lacks starting_gold / starting_soul (these match your brief).
export const START_RESOURCE_DEFAULTS = { gold: { min: 30, max: 80 }, soul: { min: 15, max: 30 } };