// All epilogue text, written from the Riftkin's point of view (second person).
// Epilogues are chosen at the Endpoint from gold/soul/flags (the most specific condition wins;
// ties go to the first entry). Sub-Epilogues are shown after the Epilogue. Failure Epilogues are game overs.

export const EPILOGUES = [
  {
    id: 'ending_default',
    title: 'Another Season',
    points: 30,
    condition: {},
    text: 'The season closes, and so does the host’s usefulness. You gather the last usable essence and press it into a small crystal.\n\nAdequate. You leave the body behind and go looking for a better one.',
  },
  {
    id: 'ending_ruin',
    title: 'Threadbare',
    points: 20,
    condition: { max_gold: 49, max_soul_essence: 19 },
    text: 'An empty purse and a thin glow. The harvest is barely a mouthful, and the crystal comes out the size of a pebble.\n\nYou sulk about it all the way to the next dimension.',
  },
  {
    id: 'ending_prosperous',
    title: 'A Shop Worth Keeping',
    points: 40,
    condition: { min_gold: 500 },
    text: 'The ledger is black, the shelves are full, and the host’s name hangs over a real storefront.\n\nYou don’t care about the shop. You care that a comfortable host makes for a very comfortable meal.',
  },
  {
    id: 'ending_devoted',
    title: 'Beyond the Ledger',
    points: 40,
    condition: { min_soul_essence: 100 },
    text: 'Your reserves are full to bursting. You could skip the harvest entirely, and you hesitate anyway, which is something dangerously close to fondness.\n\nYou will deny this later.',
  },
  {
    id: 'ending_legend',
    title: 'A Legend of the Roads',
    points: 60,
    condition: { min_gold: 500, min_soul_essence: 100 },
    text: 'A rich host and an overflowing glow. The crystal that condenses is the finest you have ever made.\n\nPeople will tell stories about the merchant who got both. You would call it luck, but you prefer “talent”.',
  },
];

export const SUB_EPILOGUES = [
  {
    id: 'epilogue_clean_books',
    title: 'Clean Books',
    condition: { flags_required: ['guild_audit_clean'] },
    text: 'The Guild framed the host’s audit stamp. You are long gone, but apprentices still stop to look at it.',
  },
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