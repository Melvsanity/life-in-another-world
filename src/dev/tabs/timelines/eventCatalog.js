// src/dev/tabs/timelines/eventCatalog.js
// Sorts adapter.listEvents() into the groups the Dev panel shows.
//   random / tale / arc -> the event picker (phases are NOT in it)
//   timeline            -> this run's phases in page order: INTRO, CP1, CP2, ..., END (rolled pages)
import { listEvents } from '../../adapter';

const byPage = (a, b) => (a.event.page ?? 0) - (b.event.page ?? 0);

export function getEventCatalog() {
  const random = [];
  const tale = [];
  const arc = [];
  const phases = [];

  for (const item of listEvents()) {
    if (item.key.startsWith('ph:')) phases.push(item);
    else if (item.key.startsWith('ar:')) arc.push({ ...item, category: 'arc' });
    else if (item.key.startsWith('tl:')) tale.push({ ...item, category: 'tale' });
    else random.push({ ...item, category: 'random' });
  }

  phases.sort(byPage);
  let n = 0;
  const timeline = phases.map((item) => {
    const type = item.event.type;
    if (type === 'main_checkpoint') n += 1;
    const name = type === 'main_intro' ? 'INTRO' : type === 'main_endpoint' ? 'END' : `CP${n}`;
    const range = item.event.page_range;
    return {
      key: item.key, name, fullName: item.event.title ?? item.event.id, page: item.event.page,
      range: range ? `${range.min}-${range.max}` : null, item,
    };
  });

  return { random, tale, arc, all: [...random, ...tale, ...arc], timeline };
}