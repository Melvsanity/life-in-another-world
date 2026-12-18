// src/content/story/world.js
// The journey map. Events write short fields (`phase`, `location`, `district`, `discovers`) and story_builder
// expands them into real `gate` / `exclude` entries from these tables, so a boundary or flag name is edited once.
//
// PHASES: how far into the run, as fractions of total_pages: [from, to]. `null` as `to` = open-ended (spillover
// past total_pages stays in the last phase). Boundaries are inclusive and may overlap: on a boundary page, events
// from both phases are eligible. A 200- or 500-page run scales on its own. Page 1 is the intro, so a range never
// starts before page 2. PLACEHOLDER boundaries: tune with tools/smoke.mjs.
export const PHASES = {
  early: [0, 0.3],
  mid:   [0.3, 0.6],
  late:  [0.6, null],
};

// LOCATIONS: every settlement. Flags follow the reference naming:
//   villages  vil_<id>_enter / vil_<id>_deny
//   cities    city_<id>_enter / city_<id>_deny / city_<id>_pass
// `window` is the location's page range as fractions of total_pages [from, to] (null = open-ended). It bounds the
// location's discovery event and its own events (they stop when the window ends). PLACEHOLDER values.
// `danger` is informational for now.
const village = (id, danger, window) => ({
  kind: 'village', window, danger,
  enter: `vil_${id}_enter`, deny: `vil_${id}_deny`,
});
// Cities: `districts` lists valid district ids. A district NOT in `open_districts` also needs the pass flag.
// (Sneaking in grants `enter` without `pass`, so only open districts are reachable.)
const city = (id, danger, window, districts, open_districts) => ({
  kind: 'city', window, danger,
  enter: `city_${id}_enter`, deny: `city_${id}_deny`, pass: `city_${id}_pass`,
  districts, open_districts,
});

export const LOCATIONS = {
  cloverleaf: village('cloverleaf', 'low', [0.02, 0.6]),
  rivermist: village('rivermist', 'very_low', [0.02, 0.6]),
  ironvein: village('ironvein', 'high', [0.2, 0.8]),
  cindergate: city(
    'cindergate', 'medium_high', [0.4, null],
    ['tavern_inn', 'market_square', 'temple', 'blacksmith_quarter', 'mercenary_guild', 'adventurer_guild', 'bathhouse', 'red_light', 'slums_back_alleys'],
    ['red_light', 'slums_back_alleys'],
  ),
};

export const WORLD = { PHASES, LOCATIONS };