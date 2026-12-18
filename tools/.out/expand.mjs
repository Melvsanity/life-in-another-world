// src/content/story/world.js
var PHASES = {
  early: [0, 0.3],
  mid: [0.3, 0.6],
  late: [0.6, null]
};
var ZONES = {
  village: [2, 30],
  travel_1: [30, 36],
  // village -> major city
  city: [36, 60],
  travel_2: [60, 66],
  // major city -> capital
  capital: [66, null]
};
var village = (id, danger, window) => ({
  kind: "village",
  zone: "village",
  window,
  danger,
  enter: `vil_${id}_enter`,
  deny: `vil_${id}_deny`
});
var city = (id, danger, window, districts, open_districts) => ({
  kind: "city",
  zone: "city",
  window,
  danger,
  enter: `city_${id}_enter`,
  deny: `city_${id}_deny`,
  pass: `city_${id}_pass`,
  districts,
  open_districts
});
var LOCATIONS = {
  cloverleaf: village("cloverleaf", "low", [0.02, 0.6]),
  rivermist: village("rivermist", "very_low", [0.02, 0.6]),
  ironvein: village("ironvein", "high", [0.2, 0.8]),
  cindergate: city(
    "cindergate",
    "medium_high",
    [0.4, null],
    ["tavern_inn", "market_square", "temple", "blacksmith_quarter", "mercenary_guild", "adventurer_guild", "bathhouse", "red_light", "slums_back_alleys"],
    ["red_light", "slums_back_alleys"]
  )
};

// src/core/config/engine_defaults.js
var REWARD_TIERS = {
  exp: { small: 1, medium: 2, large: 5 },
  soul: { small: 5, medium: 10, large: 20 }
};

// src/core/systems/helpers/storyExpand.js
var pageAt = (fraction, totalPages) => Math.round(fraction * totalPages);
function windowRange(win, totalPages) {
  if (!Array.isArray(win)) return null;
  if (!Number.isFinite(totalPages)) throw new Error("windowRange: total_pages is required to turn fractions into pages.");
  const min = Math.max(2, pageAt(win[0], totalPages));
  if (win[1] == null) return { min };
  return { min, max: Math.max(min, pageAt(win[1], totalPages)) };
}
function phaseRange(phases, PHASES2, totalPages) {
  const wins = [].concat(phases ?? []).map((p) => PHASES2?.[p]).filter(Boolean);
  if (!wins.length) return null;
  const from = Math.min(...wins.map((w) => w[0]));
  const to = wins.some((w) => w[1] == null) ? null : Math.max(...wins.map((w) => w[1]));
  return windowRange([from, to], totalPages);
}
function zoneRange(zones, ZONES2) {
  const ranges = [].concat(zones ?? []).map((z) => ZONES2[z]).filter(Boolean);
  if (!ranges.length) return null;
  const min = Math.min(...ranges.map((r2) => r2[0]));
  if (ranges.some((r2) => r2[1] == null)) return { min };
  return { min, max: Math.max(...ranges.map((r2) => r2[1])) };
}
function expandEvent(e2, { PHASES: PHASES2, ZONES: ZONES2, LOCATIONS: LOCATIONS2 }, totalPages) {
  if (!e2 || e2.phase == null && e2.zone == null && !e2.location && !e2.discovers) return e2;
  const loc = e2.location ? LOCATIONS2[e2.location] : null;
  const disc = e2.discovers ? LOCATIONS2[e2.discovers] : null;
  const place = loc ?? disc;
  const gate = { ...e2.gate ?? {} };
  if (!gate.page) {
    let range = null;
    if (e2.phase != null) range = phaseRange(e2.phase, PHASES2, totalPages);
    else if (e2.zone != null) range = zoneRange(e2.zone, ZONES2);
    else if (place?.window && totalPages != null) range = windowRange(place.window, totalPages);
    else if (place?.zone != null) range = zoneRange(place.zone, ZONES2);
    if (range) gate.page = range;
  }
  if (loc) {
    const needed = [loc.enter];
    if (loc.pass && e2.district && !(loc.open_districts ?? []).includes(e2.district)) needed.push(loc.pass);
    gate.flags = [...gate.flags ?? [], ...needed.map((flag) => ({ flag }))];
  }
  let exclude = e2.exclude;
  if (disc && !exclude?.flags?.length) exclude = { ...exclude ?? {}, flags: [{ or: [disc.enter, disc.deny] }] };
  return { ...e2, ...Object.keys(gate).length ? { gate } : {}, ...exclude !== e2.exclude ? { exclude } : {} };
}
var tierValue = (field, v, tiers) => {
  if (typeof v !== "string") return v;
  const m = /^(-?)([a-z_]+)$/.exec(v.trim());
  const n = m ? tiers[field]?.[m[2]] : void 0;
  return n == null ? v : m[1] ? -n : n;
};
var resolveOutcome = (o, tiers) => {
  if (!o) return o;
  const out = { ...o };
  const tiered = [];
  if (o.exp !== void 0) {
    out.exp = tierValue("exp", o.exp, tiers);
    if (typeof o.exp === "string" && typeof out.exp === "number") tiered.push("exp");
  }
  if (o.soul_delta !== void 0) {
    out.soul_delta = tierValue("soul", o.soul_delta, tiers);
    if (typeof o.soul_delta === "string" && typeof out.soul_delta === "number") tiered.push("soul_delta");
  }
  if (tiered.length) out.tiered = tiered;
  return out;
};
var resolveChoice = (c, tiers) => ({
  ...c,
  ...c.outcome ? { outcome: resolveOutcome(c.outcome, tiers) } : {},
  ...c.on_success ? { on_success: resolveOutcome(c.on_success, tiers) } : {},
  ...c.on_failure ? { on_failure: resolveOutcome(c.on_failure, tiers) } : {}
});
function resolveTiers(e2, tiers) {
  if (!e2) return e2;
  return {
    ...e2,
    ...Array.isArray(e2.choices) ? { choices: e2.choices.map((c) => resolveChoice(c, tiers)) } : {},
    ...Array.isArray(e2.nodes) ? { nodes: e2.nodes.map((n) => n.choices ? { ...n, choices: n.choices.map((c) => resolveChoice(c, tiers)) } : n) } : {}
  };
}

// tools/expand.mjs
var WORLD = { PHASES, ZONES, LOCATIONS };
var fails = 0;
var t = (name, cond) => {
  console.log(cond ? "PASS" : "FAIL", name);
  if (!cond) fails++;
};
var flagsOf = (e2) => (e2.gate?.flags ?? []).map((f) => f.flag);
var e = expandEvent({ id: "p1", phase: "early" }, WORLD, 100);
t("phase early on 100 pages -> 2..30", e.gate.page.min === 2 && e.gate.page.max === 30);
e = expandEvent({ id: "p2", phase: "mid" }, WORLD, 100);
t("phase mid on 100 pages -> 30..60", e.gate.page.min === 30 && e.gate.page.max === 60);
e = expandEvent({ id: "p3", phase: "late" }, WORLD, 100);
t("late phase is open-ended (no max)", e.gate.page.min === 60 && !("max" in e.gate.page));
e = expandEvent({ id: "p4", phase: ["early", "mid"] }, WORLD, 100);
t("phase list spans first start to last end", e.gate.page.min === 2 && e.gate.page.max === 60);
e = expandEvent({ id: "p5", phase: ["mid", "late"] }, WORLD, 100);
t("a list that includes an open-ended phase has no max", e.gate.page.min === 30 && !("max" in e.gate.page));
e = expandEvent({ id: "p6", phase: "mid" }, WORLD, 200);
t("phases scale with total_pages (200 pages)", e.gate.page.min === 60 && e.gate.page.max === 120);
e = expandEvent({ id: "p7", phase: "mid" }, WORLD, 500);
t("phases scale with total_pages (500 pages)", e.gate.page.min === 150 && e.gate.page.max === 300);
e = expandEvent({ id: "p8", phase: "early", gate: { page: { min: 5, max: 9 } } }, WORLD, 100);
t("a hand-written page gate wins over phase", e.gate.page.min === 5 && e.gate.page.max === 9);
e = expandEvent({ id: "p9", phase: "nope" }, WORLD, 100);
t("an unknown phase adds no page gate (the validator warns)", e.gate === void 0);
var threw = false;
try {
  expandEvent({ id: "p10", phase: "early" }, WORLD);
} catch {
  threw = true;
}
t("a phase without total_pages fails loudly", threw);
t("windowRange never starts before page 2", windowRange([0, 0.1], 100).min === 2);
t("windowRange with a null end is open-ended", !("max" in windowRange([0.4, null], 100)) && windowRange([0.4, null], 100).min === 40);
e = expandEvent({ id: "w1", location: "cloverleaf" }, WORLD, 100);
t("location with total_pages uses its window (2..60)", flagsOf(e).includes("vil_cloverleaf_enter") && e.gate.page.min === 2 && e.gate.page.max === 60);
e = expandEvent({ id: "w2", location: "cindergate", district: "red_light" }, WORLD, 100);
t("open-ended location window has no max", e.gate.page.min === 40 && !("max" in e.gate.page));
e = expandEvent({ id: "w3", discovers: "ironvein" }, WORLD, 200);
t("discovery takes its location window (ironvein on 200 pages -> 40..160)", e.gate.page.min === 40 && e.gate.page.max === 160);
e = expandEvent({ id: "w4", location: "cloverleaf", phase: "late" }, WORLD, 100);
t("an explicit phase wins over the location window", e.gate.page.min === 60 && !("max" in e.gate.page));
e = expandEvent({ id: "a", zone: "village" }, WORLD);
t("zone -> page gate", e.gate.page.min === 2 && e.gate.page.max === 30);
e = expandEvent({ id: "b", zone: ["village", "travel_1"] }, WORLD);
t("zone list spans first start to last end", e.gate.page.min === 2 && e.gate.page.max === 36);
e = expandEvent({ id: "c", zone: "capital" }, WORLD);
t("open-ended zone has no max", e.gate.page.min === 66 && !("max" in e.gate.page));
e = expandEvent({ id: "d", location: "cloverleaf" }, WORLD);
t("location without total_pages falls back to its legacy zone", flagsOf(e).includes("vil_cloverleaf_enter") && e.gate.page.min === 2 && e.gate.page.max === 30);
e = expandEvent({ id: "z1", zone: "village", phase: "late" }, WORLD, 100);
t("phase wins if an event writes both phase and zone", e.gate.page.min === 60);
e = expandEvent({ id: "f", location: "cindergate", district: "blacksmith_quarter" }, WORLD, 100);
t("pass district needs enter + pass", flagsOf(e).includes("city_cindergate_enter") && flagsOf(e).includes("city_cindergate_pass"));
e = expandEvent({ id: "g", location: "cindergate", district: "red_light" }, WORLD, 100);
t("open district needs enter only", flagsOf(e).includes("city_cindergate_enter") && !flagsOf(e).includes("city_cindergate_pass"));
e = expandEvent({ id: "h", location: "cloverleaf", gate: { page: { min: 5, max: 9 }, flags: [{ flag: "x" }] } }, WORLD, 100);
t("hand-written page wins; authored flags kept", e.gate.page.min === 5 && e.gate.page.max === 9 && flagsOf(e).includes("x") && flagsOf(e).includes("vil_cloverleaf_enter"));
e = expandEvent({ id: "i", discovers: "cloverleaf", zone: ["village"] }, WORLD);
t("discovers adds an OR exclude on enter/deny", e.exclude.flags[0].or.includes("vil_cloverleaf_enter") && e.exclude.flags[0].or.includes("vil_cloverleaf_deny"));
e = expandEvent({ id: "j", discovers: "cloverleaf", exclude: { flags: [{ flag: "mine" }] } }, WORLD);
t("an authored exclude is kept", e.exclude.flags.length === 1 && e.exclude.flags[0].flag === "mine");
var plain = { id: "p" };
t("event with no shortcuts is returned untouched", expandEvent(plain, WORLD) === plain);
var src = { id: "k", choices: [
  { label: "x", outcome: { soul_delta: "-small", exp: "medium", gold_delta: 5 } },
  { label: "y", stat_check: { stat: "int", dc: "easy" }, on_success: { exp: "large", soul_delta: 3 }, on_failure: { soul_delta: "smal" } }
] };
var r = resolveTiers(src, REWARD_TIERS);
t("'-small' soul becomes the negative tier", r.choices[0].outcome.soul_delta === -REWARD_TIERS.soul.small);
t("'medium' exp becomes the tier number", r.choices[0].outcome.exp === REWARD_TIERS.exp.medium);
t("gold is left alone", r.choices[0].outcome.gold_delta === 5);
t("on_success tiers resolve and raw numbers pass through", r.choices[1].on_success.exp === REWARD_TIERS.exp.large && r.choices[1].on_success.soul_delta === 3);
t("an unknown tier is left as written for the validator", r.choices[1].on_failure.soul_delta === "smal");
t("the source event is not mutated", src.choices[0].outcome.soul_delta === "-small" && src.choices[0].outcome.tiered === void 0);
t("tier names mark their fields as tiered", r.choices[0].outcome.tiered.length === 2 && r.choices[0].outcome.tiered.includes("soul_delta") && r.choices[0].outcome.tiered.includes("exp"));
t("only the tier-named field is marked (raw soul_delta is not)", r.choices[1].on_success.tiered.length === 1 && r.choices[1].on_success.tiered[0] === "exp");
t("an unknown tier is not marked", r.choices[1].on_failure.tiered === void 0);
t("an outcome with only raw numbers is not marked", resolveTiers({ id: "raw", choices: [{ label: "r", outcome: { soul_delta: 5, exp: 2, gold_delta: 1 } }] }, REWARD_TIERS).choices[0].outcome.tiered === void 0);
var nodes = resolveTiers({ id: "n", nodes: [{ id: "start", choices: [{ label: "a", outcome: { exp: "small" } }] }, { id: "exit", exit: true }] }, REWARD_TIERS);
t("node graphs resolve tiers too", nodes.nodes[0].choices[0].outcome.exp === REWARD_TIERS.exp.small && nodes.nodes[1].exit === true);
t("node graphs mark tiered fields too", nodes.nodes[0].choices[0].outcome.tiered[0] === "exp");
console.log(fails ? `${fails} FAILED` : "all passed");
process.exit(fails ? 1 : 0);
