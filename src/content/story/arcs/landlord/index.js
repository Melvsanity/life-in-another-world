// src/content/story/arcs/landlord/index.js
// Arc SSOT: The Landlord. Everything lives in this folder: the opener (./intro.js) and
// the chapters (./chapter1.js, ./chapter2.js). `gate` is derived from the opener's flag,
// so they can't drift. story_builder pulls `opener` out into the tale pool.
import { LANDLORD_CHAPTER_1 } from './chapter1';
import { LANDLORD_CHAPTER_2 } from './chapter2';
import { LANDLORD_OPENER, LANDLORD_OPENER_FLAG } from './ar_intro';

const LANDLORD_CHAPTERS = [LANDLORD_CHAPTER_1, LANDLORD_CHAPTER_2]; // play order; add chapter3 here

export const LANDLORD_ARC = {
  id: 'landlord',
  // Anthology card data (the arc is what you buy, not the opener)
  title: 'The Landlord',
  icon: '🗝️',
  owned_by_default: false,
  price: 150,

  opener: LANDLORD_OPENER,
  opener_flag: LANDLORD_OPENER_FLAG,
  gate: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
  exclude: null,
  chapters: LANDLORD_CHAPTERS.length,
  chapter_min_gaps: [3, 5], // pages to wait: [after the opener flag before ch1, after ch1 before ch2]
  chapter_content: LANDLORD_CHAPTERS,
};