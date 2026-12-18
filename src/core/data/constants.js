// src/core/data/constants.js
// Single source of truth for event-type strings. Never hardcode these elsewhere.
export const EVENT_TYPE = {
  RANDOM: 'random_event',
  TALE: 'tale',
  ARC: 'arc',
  INTRO: 'main_intro',
  CHECKPOINT: 'main_checkpoint',
  ENDPOINT: 'main_endpoint',
};
export const BEAT_TYPES = new Set([EVENT_TYPE.INTRO, EVENT_TYPE.ENDPOINT]);
export const CHECKPOINT_TYPES = new Set([EVENT_TYPE.INTRO, EVENT_TYPE.CHECKPOINT, EVENT_TYPE.ENDPOINT]);
export const GAME_OVER_REASON = { SOUL_DEPLETED: 'soul_depleted' };

// Flavour of a random event (content field `category`). Not the same as EVENT_TYPE: `type` is stamped by
// story_builder and read by the engine; `category` is authored and read by the scheduler/validator.
export const EVENT_CATEGORY = {
  DANGER: 'danger',       // risk; must have a penalty path
  ONE_TIME: 'one_time',   // excludes itself with a flag; Soul fillers, stat events, global randoms
  FILLER: 'filler',       // repeatable; gold / soul / exp
  RUMOR: 'rumor',         // no rewards, no checks; sets lore_<topic>_heard
  DISCOVERY: 'discovery', // introduces a village / city (enter / deny flags)
};
export const EVENT_CATEGORIES = new Set(Object.values(EVENT_CATEGORY));