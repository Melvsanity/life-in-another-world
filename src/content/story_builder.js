// src/content/story_builder.js
// Assembles the single story object (held in the store as active_campaign) from the content files in story/:
// main_intro.js, main_checkpoints.js (checkpoints + endpoint), main_epilogue.js and sub_epilogue.js.
// Types are tagged here, so content files never write `type`.
import { RANDOM_EVENTS } from './story/random_events';
import { TALES } from './story/tales';
import { INTROS } from './story/main_intro';
import { CHECKPOINTS, ENDPOINT } from './story/main_checkpoints';
import { EPILOGUES, FAILURE_EPILOGUES } from './story/main_epilogue';
import { SUB_EPILOGUES } from './story/sub_epilogue';
import { LOCATIONS, PHASES, WORLD } from './story/world';
import { validateStory } from '../core/systems/helpers/storyValidation';
import { expandEvent, resolveTiers, stampChains } from '../core/systems/helpers/storyExpand';
import { REWARD_TIERS } from '../core/config/engine_defaults';
import { EVENT_TYPE } from '../core/data/constants';

// One source for the run length: it sets story.total_pages and turns every phase / window fraction into pages.
const TOTAL_PAGES = 100;

// Chained tales: a member (has chain_head) is owned when its head is. If the head is free by default,
// isOwned can't see the head, so the member copies that flag here.
const headFree = new Set(TALES.filter((t) => !t.chain_head && t.owned_by_default).map((t) => t.id));

const tiers = (e) => resolveTiers(e, REWARD_TIERS);
const prep = (e) => tiers(expandEvent(e, WORLD, TOTAL_PAGES));

export const MERCHANT_STORY = {
  id: 'merchant_life',
  title: 'Merchant Life in Another World',
  total_pages: TOTAL_PAGES,
  phases: PHASES,
  locations: LOCATIONS,
  // Starting resources are rolled per run inside these ranges (a plain number means fixed).
  // Keep Soul's min above the first Soul costs so a bad roll can't end the run early.
  starting_gold: { min: 30, max: 80 },
  starting_soul: { min: 20, max: 30 },
  // Intro variations: one is picked per run. Checkpoints/endpoint carry a page_range; pages are rolled at run start.
  intros: INTROS.map((i) => ({ ...tiers(i), type: i.beat_type })),
  checkpoints: [
    ...[...CHECKPOINTS].sort((a, b) => a.page_range.min - b.page_range.min),
    ENDPOINT,
  ].map((p) => ({ ...tiers(p), type: p.beat_type })),
  random_events: RANDOM_EVENTS.map((e) => ({ ...prep(e), type: EVENT_TYPE.RANDOM })),
  tales: stampChains(TALES.map((t) => ({
    icon: '📖', ...prep(t),
    ...(t.chain_head && headFree.has(t.chain_head) ? { owned_by_default: true } : {}),
    type: EVENT_TYPE.TALE,
  }))),
  epilogues: EPILOGUES,
  sub_epilogues: SUB_EPILOGUES,
  failure_epilogues: FAILURE_EPILOGUES,
};

if (import.meta.env?.DEV) validateStory(MERCHANT_STORY, WORLD);