// src/content/story/random_events/index.js
// Barrel: every random event. Files are named re_<category>.js; vil_<location>/ folders hold location events.
// Only files that exist are listed. Add re_3_late_one_time.js here when it is written.

import { GLOBAL_FILLER_EVENTS } from './re_global_filler';
// import { GLOBAL_RUMOR_EVENTS } from './re_global_rumor';
// import { GLOBAL_ONE_TIME_EVENTS } from './re_global_one_time';

import { EARLY_FILLER_EVENTS } from './re_early_filler';
import { EARLY_DANGER_EVENTS } from './re_early_danger';
// import { EARLY_ONE_TIME_EVENTS } from './re_early_one_time';

import { LATE_FILLER_EVENTS } from './re_late_filler';
import { LATE_DANGER_EVENTS } from './re_late_danger';
// import { LATE_ONE_TIME_EVENTS } from './re_late_one_time';

// LOCATIONS
import { CLOVERLEAF_EVENTS } from './vil_cloverleaf';
// import { RIVERMIST_EVENTS } from './vil_rivermist';
// import { IRONVEIN_EVENTS } from './vil_ironvein';
// import { CINDERGATE_EVENTS } from './city_cindergate';

import { DUMMY_EVENTS } from './re_dummy'; // TEST ONLY

export const RANDOM_EVENTS = [
  ...GLOBAL_FILLER_EVENTS,
  // ...GLOBAL_RUMOR_EVENTS, 
  // ...GLOBAL_ONE_TIME_EVENTS, 
  ...EARLY_FILLER_EVENTS, 
  ...EARLY_DANGER_EVENTS,
  // ...EARLY_ONE_TIME_EVENTS, 
  ...LATE_FILLER_EVENTS, 
  ...LATE_DANGER_EVENTS,
  // ...LATE_ONE_TIME_EVENTS,

  ...CLOVERLEAF_EVENTS,

  ...DUMMY_EVENTS, // TEST ONLY: remove before shipping
];