// src/content/story/random_events/vil_cloverleaf/index.js
// Cloverleaf Village (danger: Low). Every event except the discovery opener is gated on vil_cloverleaf_enter.
// Page window: LOCATIONS.cloverleaf in story/world.js (fractions of total_pages).
import { CLOVERLEAF_DISCOVERY } from './re_discovery';
import { CLOVERLEAF_FILLER } from './re_filler';
import { CLOVERLEAF_ONE_TIME } from './re_one_time';
import { CLOVERLEAF_DANGER } from './re_danger';
import { CLOVERLEAF_RUMOR } from './re_rumor';

export const CLOVERLEAF_EVENTS = [
  ...CLOVERLEAF_DISCOVERY, ...CLOVERLEAF_FILLER, ...CLOVERLEAF_ONE_TIME, ...CLOVERLEAF_DANGER, ...CLOVERLEAF_RUMOR,
];