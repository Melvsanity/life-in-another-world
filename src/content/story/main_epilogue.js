// src/content/story/main_epilogue.js
// Epilogue text is written from the Riftkin's point of view (second person).
// EPILOGUES: only ONE is picked at the Endpoint. The highest `priority` wins, then the condition with more fields;
// ties go to the first entry.
//
// DEFAULT EPILOGUES (max 3) are resource based and play when no storyline ending matches. One of them must keep an
// empty condition. If a run has both the gold and the Soul amount, the first one listed wins.
//
// STORYLINE ENDINGS (not written yet): a Tale sets an `epilogue_<storyline>_*` flag (noble, merchant, ...) only on the
// result that changes the protagonist's future. Only connected combinations get an ending here; a single flag gets a
// sub-epilogue and falls back to a default epilogue. FAILURE_EPILOGUES are game overs.

// Levels rank the SHAPE of the achievement, so a new storyline type (noble, merchant, ...) needs no new level.
// TIES: if two endings share a level and have the same condition fields, the one listed FIRST wins, so list endings
// in order of importance.
const ENDING_PRIORITY = {
  DEFAULT: 0,   // no flags (resources only)
  PAIR: 1,      // 2 flags, same storyline type
  CROSSOVER: 2, // 2 flags, different types
  TRIO: 3,      // 3 flags, same type
  FINALE: 4,    // 3+ flags across 2 or more types
};

export const EPILOGUES = [
  {
    id: 'ending_default',
    title: 'Another Season',
    points: 30,
    priority: ENDING_PRIORITY.DEFAULT,
    condition: {},
    text: 'The season closes, and so does the host’s usefulness. You gather the last usable essence and press it into a small crystal.\n\nAdequate. You leave the body behind and go looking for a better one.',
  },
  {
    id: 'ending_prosperous',
    title: 'A Shop Worth Keeping',
    points: 40,
    priority: ENDING_PRIORITY.DEFAULT,
    condition: { min_gold: 500 },
    text: 'The ledger is black, the shelves are full, and the host’s name hangs over a real storefront.\n\nYou don’t care about the shop. You care that a comfortable host makes for a very comfortable meal.',
  },
  {
    id: 'ending_devoted',
    title: 'Beyond the Ledger',
    points: 40,
    priority: ENDING_PRIORITY.DEFAULT,
    condition: { min_soul_essence: 100 },
    text: 'Your reserves are full to bursting. You could skip the harvest entirely, and you hesitate anyway, which is something dangerously close to fondness.\n\nYou will deny this later.',
  },

  // SAMPLES (commented out until the Tales that set these flags exist)
  // {
  //   id: 'ending_baron',
  //   title: 'TITLE',
  //   points: 100,
  //   priority: ENDING_PRIORITY.FINALE,
  //   condition: { flags_required: ['epilogue_noble_runaway_ally', 'epilogue_noble_succession_won', 'epilogue_merchant_partner'] },
  //   text: 'TEXT',
  // },
  // {
  //   id: 'ending_noble_house',
  //   title: 'TITLE',
  //   points: 80,
  //   priority: ENDING_PRIORITY.TRIO,
  //   condition: { flags_required: ['epilogue_noble_runaway_ally', 'epilogue_noble_succession_won', 'epilogue_noble_house_restored'] },
  //   text: 'TEXT',
  // },
  // {
  //   id: 'ending_noble_backer',
  //   title: 'TITLE',
  //   points: 70,
  //   priority: ENDING_PRIORITY.CROSSOVER,
  //   condition: { flags_required: ['epilogue_noble_runaway_ally', 'epilogue_merchant_partner'] },
  //   text: 'TEXT',
  // },
  // {
  //   id: 'ending_noble_alliance',
  //   title: 'TITLE',
  //   points: 60,
  //   priority: ENDING_PRIORITY.PAIR,
  //   condition: { flags_required: ['epilogue_noble_runaway_ally', 'epilogue_noble_succession_won'] },
  //   text: 'TEXT',
  // },
];

export const FAILURE_EPILOGUES = [
  {
    id: 'failure_soul_depleted',
    title: 'Hollowed Out',
    points: 15,
    condition: { reason: 'soul_depleted' },
    text: 'The last of your essence gutters out, and instinct takes over. You turn on the only source left and drink the host dry, down to the last warm flicker.\n\nBitter, as always. You curl up inside the husk and sleep, small and thin, until hunger wakes you and it is time to find another.',
  },
];