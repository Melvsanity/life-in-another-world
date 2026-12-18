// tools/ids.mjs: lists random events that are not real events.
import { STORY } from '../src/core/data/content_registry';
const bad = STORY.random_events.map((e, i) => [i, e]).filter(([, e]) => !e.id || !Array.isArray(e.choices));
console.log('total', STORY.random_events.length, '| broken', bad.length);
bad.slice(0, 5).forEach(([i, e]) => console.log(i, Array.isArray(e) ? 'an array' : Object.keys(e).slice(0, 6)));