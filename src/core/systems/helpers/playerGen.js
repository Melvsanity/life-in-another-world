// src/core/systems/helpers/playerGen.js
import { STAT_ROLL, START_RESOURCE_DEFAULTS } from '../../config/engine_defaults';

export const DEFAULT_PLAYER_NAME = 'Traveler';
// Placeholder pools (swap for lore-appropriate names). Each run draws one first name + one surname.
const FIRST = ['Aldric', 'Brenna', 'Cassian', 'Dorian', 'Elara', 'Fenwick', 'Gwen', 'Halric', 'Isolde', 'Jorun',
  'Kestrel', 'Lysa', 'Marek', 'Nessa', 'Orrin', 'Perrin', 'Quill', 'Rowan', 'Sabine', 'Tobin', 'Ulric', 'Vesper', 'Wren', 'Yara'];
const LAST = ['Ashby', 'Brightwater', 'Coldwell', 'Dunmore', 'Everhart', 'Fairfax', 'Greywick', 'Hollis', 'Ironside',
  'Kettleby', 'Marlowe', 'Northcott', 'Oakheart', 'Pennywhistle', 'Redfern', 'Stonebridge', 'Thornfield', 'Wickham'];
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
export const rollName = () => `${pickOne(FIRST)} ${pickOne(LAST)}`;

export const rollStats = () => ({
  str: randInt(STAT_ROLL.min, STAT_ROLL.max), int: randInt(STAT_ROLL.min, STAT_ROLL.max),
  cha: randInt(STAT_ROLL.min, STAT_ROLL.max), vit: randInt(STAT_ROLL.min, STAT_ROLL.max),
});

// Starting Gold / Soul for a run. The story gives { min, max } (a plain number is fixed).
// A missing or invalid value warns and falls back to START_RESOURCE_DEFAULTS instead of crashing startRun.
function rollValue(v, fallback, label) {
  if (typeof v === 'number' && Number.isFinite(v)) return Math.round(v);
  if (v && Number.isFinite(v.min) && Number.isFinite(v.max)) {
    return randInt(Math.round(Math.min(v.min, v.max)), Math.round(Math.max(v.min, v.max)));
  }
  console.warn(`rollStartingResources: story.${label} is missing or invalid; using defaults.`);
  return randInt(fallback.min, fallback.max);
}
export const rollStartingResources = (story) => ({
  gold: rollValue(story?.starting_gold, START_RESOURCE_DEFAULTS.gold, 'starting_gold'),
  soul: rollValue(story?.starting_soul, START_RESOURCE_DEFAULTS.soul, 'starting_soul'),
});