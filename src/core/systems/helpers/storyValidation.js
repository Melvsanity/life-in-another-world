// src/core/systems/helpers/storyValidation.js
// Dev-only authoring checks. Warns, never throws.
import { CHECKPOINT_TYPES, GAME_OVER_REASON, EVENT_CATEGORY, EVENT_CATEGORIES } from '../../data/constants';
import { DC_MODIFIERS, PACING_CONFIG } from '../../config/engine_defaults';
import { flattenFlagUnlocks } from './flagHelpers';
import { phaseRange } from './storyExpand';

const STAT_KEYS = ['str', 'int', 'cha', 'vit'];
// A phase should have at least this many always-eligible generic random events (no location, no flag gate).
const MIN_GENERIC_PER_PHASE = 10;

const choicesOf = (e) => (Array.isArray(e.nodes) ? e.nodes.flatMap((n) => n.choices ?? []) : e.choices ?? []);
// Pages the player can actually see: exit nodes are never shown.
const pageChoiceSets = (e) => (Array.isArray(e.nodes) ? e.nodes.filter((n) => !n.exit).map((n) => n.choices ?? []) : [e.choices ?? []]);
const outcomesOf = (e) => choicesOf(e).flatMap((c) => [c.outcome, c.on_success, c.on_failure].filter(Boolean));
const flagsSetBy = (o) => flattenFlagUnlocks(o?.unlocks?.flags);
const excludeFlags = (e) => flattenFlagUnlocks(e.exclude?.flags);
const hurts = (o) => (o.gold_delta ?? 0) < 0 || (o.soul_delta ?? 0) < 0 || Object.values(o.stat_delta ?? {}).some((v) => v < 0);
// A fraction window [from, to] (to may be null = open-ended) must sit inside 0..1 with from < to.
const badWindow = (win) => !Array.isArray(win) || typeof win[0] !== 'number' || (win[1] != null && typeof win[1] !== 'number')
  || win[0] < 0 || win[0] > 1 || (win[1] != null && (win[1] > 1 || win[1] <= win[0]));

// Global events (no phase, location, discovery or page gate) are meant to scale with progression, so their gold must be a
// tier name ('small' / 'medium' / 'large') and they must not have a `cost`: a raw gold_delta or a cost stays fixed on every page.
// Returns one message per problem. (Exported so tools/scale.mjs can test it.)
export function findGlobalScalingIssues(events) {
  const issues = [];
  (events ?? []).forEach((e) => {
    const isGlobal = e.phase == null && !e.location && !e.discovers && !e.gate?.page && e.category !== EVENT_CATEGORY.DISCOVERY;
    if (!isGlobal) return;
    if (outcomesOf(e).some((o) => typeof o.gold_delta === 'number' && o.gold_delta !== 0 && !o.tiered?.includes('gold_delta'))) {
      issues.push(`Global event '${e.id}' has a raw gold_delta, which never scales. Use a gold tier ('small' / 'medium' / 'large') or give the event a phase.`);
    }
    if (choicesOf(e).some((c) => c.cost)) issues.push(`Global event '${e.id}' has a cost, which never scales. Remove it or give the event a phase.`);
  });
  return issues;
}

export function validateStory(story, world = null) {
  if (!import.meta.env?.DEV) return;
  const w = (m) => console.warn(`⚠ [story] ${m}`);
  const total = story.total_pages;
  const intros = story.intros ?? [];
  const cps = story.checkpoints ?? [];

  if (!intros.length) w('No intros. Add at least one to INTROS.');
  intros.forEach((i) => { if (i.type !== 'main_intro') w(`Intro '${i.id}' must have beat_type 'main_intro'.`); });

  let prevMin = 1;
  cps.forEach((cp) => {
    const r = cp.page_range;
    if (!r || r.min == null || r.max == null) { w(`Checkpoint '${cp.id}' needs page_range: { min, max }.`); return; }
    if (r.min > r.max) w(`Checkpoint '${cp.id}' range has min ${r.min} > max ${r.max}.`);
    if (r.min < 2 || r.max > total) w(`Checkpoint '${cp.id}' range ${r.min}-${r.max} is outside 2..${total}.`);
    if (r.max < prevMin) w(`Checkpoint '${cp.id}' range ends before the previous checkpoint's range starts (keep CHECKPOINTS in story order).`);
    prevMin = Math.max(prevMin, r.min);
    if (!CHECKPOINT_TYPES.has(cp.type) || cp.type === 'main_intro') w(`Checkpoint '${cp.id}' has bad type '${cp.type}'.`);
  });
  if (cps[cps.length - 1]?.type !== 'main_endpoint') w('Last checkpoint should be main_endpoint.');
  if (!(story.endings ?? []).some((e) => !e.condition || Object.keys(e.condition).length === 0)) w('No guaranteed default ending (empty condition).');
  const reason = GAME_OVER_REASON.SOUL_DEPLETED;
  if (!(story.failure_endings ?? []).some((f) => f.condition?.reason == null || f.condition.reason === reason)) {
    w(`No failure ending matches '${reason}'. Add one (a condition without a reason matches any).`);
  }

  const all = [...intros, ...cps, ...(story.random_events ?? []), ...(story.tales ?? [])];

  // Ids key cooldowns, history and seen lists, so they must be unique across ALL content files.
  const seenIds = new Set();
  all.forEach((e) => {
    if (!e.id) { w(`An event has no id (title '${e.title ?? '?'}').`); return; }
    if (seenIds.has(e.id)) w(`Duplicate event id '${e.id}'.`);
    seenIds.add(e.id);
  });

  // A page with no visible choice has no button (soft-lock). Every-choice-costs can soft-lock at 0 gold/soul.
  all.forEach((e) => {
    if (e.stub) return; // stub chapters are replaced by the fallback at runtime
    pageChoiceSets(e).forEach((set) => {
      if (!set.length) { w(`'${e.id}' has a page with no choices (no button would show).`); return; }
      if (set.every((c) => c.cost)) w(`'${e.id}' has a choice set where every choice costs something. Add a free choice.`);
      if (set.every((c) => c.requires)) w(`'${e.id}' has a choice set where every choice has requires; it can show zero choices. Add one with no requires.`);
    });
  });

  // Typos here silently become stat 2 / dc modifier 0 at runtime.
  all.forEach((e) => choicesOf(e).forEach((c) => {
    const sc = c.stat_check;
    if (!sc) return;
    if (!STAT_KEYS.includes(sc.stat)) w(`'${e.id}' has a stat_check with unknown stat '${sc.stat}'.`);
    if (!(sc.dc in DC_MODIFIERS)) w(`'${e.id}' has a stat_check with unknown dc '${sc.dc}' (use ${Object.keys(DC_MODIFIERS).join('/')}).`);
  }));

  // exp / soul_delta / gold_delta must be numbers by now. A leftover string is an unknown tier name (typo): it would break the economy.
  all.forEach((e) => outcomesOf(e).forEach((o) => {
    ['exp', 'soul_delta', 'gold_delta'].forEach((k) => {
      if (o[k] !== undefined && typeof o[k] !== 'number') w(`'${e.id}' has ${k}: '${o[k]}', which is not a number or a known reward tier.`);
    });
  }));

  // Chained tales: members point at a head; only the head is sold.
  const tales = story.tales ?? [];
  const byId = new Map(tales.map((t) => [t.id, t]));
  tales.filter((t) => t.chain_head).forEach((t) => {
    const head = byId.get(t.chain_head);
    if (!head) { w(`Tale '${t.id}' has chain_head '${t.chain_head}' which doesn't exist.`); return; }
    if (head.chain_head) w(`Tale '${t.id}' points at '${head.id}', which is itself a chain member. Point at the first act.`);
    if (t.price != null) w(`Tale '${t.id}' is a chain member, so its price is ignored. Price only the head.`);
    if (!t.gate?.flags) w(`Tale '${t.id}' is a chain member with no flag gate; it can fire before the earlier act.`);
  });

  // Tales can repeat within a run unless they exclude themselves with a flag they set.
  tales.filter((t) => !t.stub && !t.repeatable && !excludeFlags(t).length).forEach((t) => {
    w(`Tale '${t.id}' has no exclude flag, so it can repeat within a run. Add one (and set it in an outcome), or write repeatable: true.`);
  });

  // ── Chained tales: entry window, conclusion marker, reachable continuations ──
  // Chain ids are stamped by the builder (storyExpand.stampChains). Reachability is optimistic (it assumes every outcome of
  // an event may fire), so it only reports continuations and conclusions that can NEVER be reached. If a chain still gets
  // stuck at runtime, taleTracker.auditChains closes it as failed and reports it.
  const entryLimit = Math.floor(total * PACING_CONFIG.chainEntryLimit);
  const flagsOf = (e) => outcomesOf(e).flatMap(flagsSetBy);
  const gateOk = (entries, mine, other) => (entries ?? []).every((g) => {
    const has = (f) => mine.has(f) || other.has(f);
    return g.or ? g.or.some(has) : g.and ? g.and.every(has) : has(g.flag);
  });
  [...new Set(tales.filter((t) => t.chain_id).map((t) => t.chain_id))].forEach((cid) => {
    const inChain = tales.filter((t) => t.chain_id === cid);
    const entry = inChain.find((t) => t.chain_entry);
    if (!entry) return; // a missing head is reported above
    const rest = inChain.filter((t) => t !== entry);

    const max = entry.gate?.page?.max;
    if (max == null || max > entryLimit) {
      w(`Chain '${cid}': the entry '${entry.id}' must stop being eligible by page ${entryLimit} (${Math.round(PACING_CONFIG.chainEntryLimit * 100)}% of the run). Set gate.page.max.`);
    }
    if (entry.repeatable) w(`Chain '${cid}': the entry '${entry.id}' is repeatable, but a chain can only start once.`);
    if (entry.chain_end) w(`Chain '${cid}': the entry '${entry.id}' is marked chain_end but has continuations.`);
    const enders = rest.filter((t) => t.chain_end);
    if (!enders.length) w(`Chain '${cid}' has no chain_end event, so it could never conclude (and the run would wait for it).`);

    // Which continuations can ever become eligible? Start from the entry and keep adding every act whose gate flags are
    // set by an earlier act of this chain (or by any event outside it).
    const external = new Set(all.filter((e) => !inChain.includes(e)).flatMap(flagsOf));
    const have = new Set(flagsOf(entry));
    const reached = new Set([entry.id]);
    for (let grew = true; grew;) {
      grew = false;
      rest.forEach((m) => {
        if (reached.has(m.id) || !gateOk(m.gate?.flags, have, external)) return;
        reached.add(m.id);
        flagsOf(m).forEach((f) => have.add(f));
        grew = true;
      });
    }
    rest.filter((m) => !reached.has(m.id)).forEach((m) => {
      const missing = flattenFlagUnlocks(m.gate?.flags).filter((f) => !have.has(f) && !external.has(f));
      w(`Chain '${cid}': continuation '${m.id}' can never become eligible; its gate needs ${missing.length ? `[${missing.join(', ')}]` : 'an earlier act'}, which no earlier event of the chain sets.`);
    });
    if (enders.length && !enders.some((m) => reached.has(m.id))) w(`Chain '${cid}': no chain_end event is reachable, so the chain can never conclude.`);
    rest.forEach((m) => {
      if (flattenFlagUnlocks(m.gate?.flags).some((f) => excludeFlags(m).includes(f))) w(`Chain '${cid}': '${m.id}' excludes itself on a flag its own gate requires, so it can never play.`);
      if (m.gate?.page?.max != null) w(`Chain '${cid}': continuation '${m.id}' has a page limit (gate.page.max). A chain can run past the baseline page, so it could expire and the runtime would close the chain.`);
    });
  });

  // ── World: phases, locations, districts ──
  const randoms = story.random_events ?? [];
  if (world) {
    const { LOCATIONS, PHASES } = world;

    // Phases: fractions of total_pages. No holes, and the last one open-ended so spillover pages belong to a phase.
    if (PHASES) {
      const list = Object.entries(PHASES);
      list.forEach(([id, win]) => { if (badWindow(win)) w(`Phase '${id}' has a bad range ${JSON.stringify(win)} (use [from, to] inside 0..1 with from < to; to may be null).`); });
      let reach = 0;
      list.filter(([, win]) => !badWindow(win)).sort((a, b) => a[1][0] - b[1][0]).forEach(([id, [from, to]]) => {
        if (from > reach) w(`Phases leave a hole: ${Math.round(reach * 100)}%-${Math.round(from * 100)}% of the run belongs to no phase (before '${id}').`);
        reach = Math.max(reach, to ?? Infinity);
      });
      if (reach !== Infinity) w(`The last phase ends at ${Math.round(reach * 100)}% of the run. Make one open-ended (to: null) so spillover pages have a phase.`);
    }

    // Location windows: every location needs one (it bounds its discovery event and its own events).
    Object.entries(LOCATIONS).forEach(([id, loc]) => {
      if (!loc.window) w(`Location '${id}' has no window [from, to] (fractions of total_pages).`);
      else if (badWindow(loc.window)) w(`Location '${id}' has a bad window ${JSON.stringify(loc.window)} (use [from, to] inside 0..1 with from < to; to may be null).`);
    });

    [...randoms, ...tales].forEach((e) => {
      // Leftover from the old zone system: it is no longer read, so the event would lose its page gate.
      if (e.zone != null) w(`'${e.id}' has a legacy zone '${[].concat(e.zone).join(',')}', which is ignored. Replace it with phase (or a location).`);
      [].concat(e.phase ?? []).forEach((p) => { if (!PHASES || !(p in PHASES)) w(`'${e.id}' has unknown phase '${p}'.`); });
      [['location', e.location], ['discovers', e.discovers]].forEach(([k, id]) => { if (id && !(id in LOCATIONS)) w(`'${e.id}' has unknown ${k} '${id}'.`); });
      const loc = LOCATIONS[e.location];
      if (e.district) {
        if (!loc) w(`'${e.id}' has a district but no valid location.`);
        else if (!loc.districts) w(`'${e.id}': '${e.location}' has no districts.`);
        else if (!loc.districts.includes(e.district)) w(`'${e.id}' has unknown district '${e.district}' for '${e.location}'.`);
      } else if (loc?.pass) {
        w(`'${e.id}' is in city '${e.location}' with no district, so it is gated on entry only (no pass check).`);
      }
    });

    // Starvation: always-eligible generic randoms per phase.
    const starvation = (label, ps, pe) => {
      const counts = {};
      let n = 0;
      randoms.filter((e) => !e.location && !e.discovers && e.category !== EVENT_CATEGORY.DISCOVERY && !e.gate?.flags?.length
        && (e.gate?.page?.min ?? -Infinity) <= (pe ?? Infinity) && (e.gate?.page?.max ?? Infinity) >= ps)
        .forEach((e) => { counts[e.category ?? 'none'] = (counts[e.category ?? 'none'] ?? 0) + 1; n++; });
      if (n < MIN_GENERIC_PER_PHASE) w(`${label} has ${n} always-eligible generic random events (aim for ${MIN_GENERIC_PER_PHASE}+). By category: ${JSON.stringify(counts)}.`);
    };
    if (PHASES) {
      Object.keys(PHASES).forEach((pid) => {
        const r = !badWindow(PHASES[pid]) ? phaseRange(pid, PHASES, total) : null;
        // Boundary pages belong to both neighbouring phases, so count events that reach the phase's interior pages
        // (otherwise an event ending at the boundary would hide a shortage in the next phase).
        if (r) starvation(`Phase '${pid}'`, r.min + 1, r.max == null ? undefined : r.max - 1);
      });
    }
  }

  // ── Random-event categories ──
  randoms.forEach((e) => {
    const cat = e.category;
    if (cat == null) { w(`Random event '${e.id}' has no category (${[...EVENT_CATEGORIES].join('/')}).`); return; }
    if (!EVENT_CATEGORIES.has(cat)) { w(`Random event '${e.id}' has unknown category '${cat}'.`); return; }
    const outs = outcomesOf(e);
    const setFlags = new Set(outs.flatMap(flagsSetBy));
    const choices = choicesOf(e);

    if (cat === EVENT_CATEGORY.DANGER && !outs.some(hurts) && !choices.some((c) => c.cost)) {
      w(`Danger event '${e.id}' has no penalty path (a negative gold/soul/stat delta or a cost).`);
    }
    if (cat === EVENT_CATEGORY.RUMOR) {
      if (choices.some((c) => c.stat_check)) w(`Rumor '${e.id}' has a stat_check; rumors have no checks.`);
      if (outs.some((o) => o.gold_delta || o.soul_delta || o.exp || o.stat_delta)) w(`Rumor '${e.id}' gives or takes a resource; rumors have no rewards.`);
      if (choices.some((c) => !flagsSetBy(c.outcome).length)) w(`Rumor '${e.id}' has a choice that sets no flag (every choice should set its lore flag).`);
      if (!excludeFlags(e).some((f) => setFlags.has(f))) w(`Rumor '${e.id}' does not exclude itself on a flag it sets (one-time).`);
    }
    if (cat === EVENT_CATEGORY.ONE_TIME) {
      if (!excludeFlags(e).length) w(`One-time event '${e.id}' has no exclude flag.`);
      else if (!excludeFlags(e).some((f) => setFlags.has(f))) w(`One-time event '${e.id}' excludes on a flag no outcome sets, so it never stops repeating.`);
    }
    if (cat === EVENT_CATEGORY.DISCOVERY) {
      const loc = world?.LOCATIONS?.[e.discovers];
      if (!e.discovers) w(`Discovery '${e.id}' needs a 'discovers' field naming a location.`);
      else if (loc) {
        if (!setFlags.has(loc.enter)) w(`Discovery '${e.id}' never sets '${loc.enter}'.`);
        if (!setFlags.has(loc.deny)) w(`Discovery '${e.id}' never sets '${loc.deny}'.`);
        if (loc.pass && !setFlags.has(loc.pass)) w(`Discovery '${e.id}' never sets the pass flag '${loc.pass}'.`);
        const ex = excludeFlags(e);
        if (!ex.includes(loc.enter) || !ex.includes(loc.deny)) w(`Discovery '${e.id}' should exclude on '${loc.enter}' or '${loc.deny}' (use { or: [...] }, not two entries).`);
        if (!loc.window && e.phase == null && !e.gate?.page) w(`Discovery '${e.id}': location '${e.discovers}' has no window, so the discovery has no page range.`);
      }
    }
  });

  findGlobalScalingIssues(randoms).forEach(w);

  // ── Flags that are read but never set ──
  // A gate / exclude / requires flag that no outcome sets is usually a typo, or a rumor / discovery you haven't written yet.
  const flagSet = new Set(all.flatMap((e) => outcomesOf(e).flatMap(flagsSetBy)));
  const used = new Map(); // flag -> first event that reads it
  const use = (flag, id) => { if (flag && !used.has(flag)) used.set(flag, id); };
  [...randoms, ...tales].forEach((e) => {
    flattenFlagUnlocks(e.gate?.flags).forEach((f) => use(f, e.id));
    excludeFlags(e).forEach((f) => use(f, e.id));
  });
  all.forEach((e) => choicesOf(e).forEach((c) => (c.requires?.flags ?? []).forEach((f) => use(f, e.id))));
  used.forEach((id, flag) => { if (!flagSet.has(flag)) w(`Flag '${flag}' is read by '${id}' but no outcome ever sets it.`); });
}