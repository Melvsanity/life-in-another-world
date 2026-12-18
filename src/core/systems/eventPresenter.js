// src/core/systems/eventPresenter.js
import { hasNodeGraph, flattenNode, filterChoicesByRequires } from './helpers/eventHelpers';
import { resolveNodeText, interpolateText, buildVars } from './helpers/textHelpers';

export function buildRuntimeEvent(scheduled, state, fallback) {
  const so = scheduled.event;
  const f = (choices) => filterChoicesByRequires(choices, state.world_flags, state.stats, state.soul_essence);
  let ev;

  if (so.stub && fallback?.fallbackStub) {
    const s = fallback.fallbackStub;
    ev = { id: so.id, type: so.type, title: s.title, text: s.text, image: s.image ?? null, choices: f(s.choices) };
  } else if (hasNodeGraph(so)) {
    ev = flattenNode(so, 'start', state.world_flags, state.stats, state.soul_essence);
  } else {
    ev = { id: so.id, type: so.type, title: so.title, text: resolveNodeText(so.text, so.text_variants, state.world_flags), image: so.image ?? null, choices: f(so.choices) };
  }

  if (so.chapter != null) {
    ev.arc_id = scheduled.arcId;
    ev.chapter = so.chapter;
    ev.auto_chapter_complete = !!scheduled.isStubChapter;
  }
  ev.text = interpolateText(ev.text, buildVars(state));
  return ev;
}
