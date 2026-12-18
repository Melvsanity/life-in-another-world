// src/content/story/random_events/index.js
// Barrel: every random event. Files are named re_<tier>_<category>.js; vil_<location>/ folders hold location events.
// Only files that exist are listed. Add re_3_late_*.js and re_0_global_filler/danger.js here when they are written.
import { GLOBAL_RUMOR_EVENTS } from './re_0_global_rumor';
import { GLOBAL_ONE_TIME_EVENTS } from './re_0_global_one_time';
import { GLOBAL_FILLER_EVENTS } from './re_0_global_filler';

import { EARLY_FILLER_EVENTS } from './re_1_early_filler';
import { EARLY_ONE_TIME_EVENTS } from './re_1_early_one_time';
import { EARLY_DANGER_EVENTS } from './re_1_early_danger';

import { MID_FILLER_EVENTS } from './re_2_mid_filler';
import { MID_ONE_TIME_EVENTS } from './re_2_mid_one_time';
import { MID_DANGER_EVENTS } from './re_2_mid_danger';

// import { LATE_FILLER_EVENTS } from './re_3_late_filler';
// import { LATE_ONE_TIME_EVENTS } from './re_3_late_one_time';
// import { LATE_DANGER_EVENTS } from './re_3_late_danger';

// LOCATIONS
import { CLOVERLEAF_EVENTS } from './vil_cloverleaf';
// import { RIVERMIST_EVENTS } from './vil_rivermist';
// import { IRONVEIN_EVENTS } from './vil_ironvein';
// import { CINDERGATE_EVENTS } from './city_cindergate';

export const RANDOM_EVENTS = [
  ...GLOBAL_RUMOR_EVENTS, ...GLOBAL_ONE_TIME_EVENTS, ...GLOBAL_FILLER_EVENTS,
  ...EARLY_FILLER_EVENTS, ...EARLY_ONE_TIME_EVENTS, ...EARLY_DANGER_EVENTS,
  ...MID_FILLER_EVENTS, ...MID_ONE_TIME_EVENTS, ...MID_DANGER_EVENTS,
  ...CLOVERLEAF_EVENTS,
];