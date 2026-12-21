// src/content/story/main_checkpoints.js
//  CHECKPOINTS  Each has a `page_range: { min, max }`. A page is rolled inside the range when the run starts, so
//               the checkpoint appears on a random page of its range and is guaranteed to appear by `max`.
//               Keep them in story order (ranges may touch or overlap; order is still kept).
//  ENDPOINT     A single event, always last. It also has a `page_range`, rolled the same way.
//
// IDs: checkpoint_N, endpoint. The scene name lives in `title`.
// Costs live on choices as `cost: { gold?, soul? }`. Every choice set MUST contain at least one free choice.
// Event shape: flat ({ text, choices }) or node graph ({ nodes: [...] }).

export const CHECKPOINTS = [
  {
    id: 'checkpoint_1', title: 'The Gate Toll', beat_type: 'main_checkpoint', page_range: { min: 20, max: 30 },
    text: 'The gate guard holds out a hand. “Merchants pay. Or you can make it worth my while to look away.”',
    choices: [
      { label: 'Pay 40 gold', cost: { gold: 40 }, outcome: { text: 'He waves you through, smiling.' } },
      { label: 'Offer a sliver of your essence', cost: { soul: 8 }, outcome: { text: 'The guard shivers, nods, and steps aside. You feel a little thinner.' } },
      {
        label: 'Talk your way through', stat_check: { stat: 'cha', dc: 'hard' },
        on_success: { text: 'You chat until he forgets he asked. Free passage.', exp: 1 },
        on_failure: { text: 'He takes his toll anyway, plus a “talking fee”.', gold_delta: -60 },
      },
    ],
  },
  {
    id: 'checkpoint_2', title: 'The Guild Audit', beat_type: 'main_checkpoint', page_range: { min: 55, max: 65 },
    text: 'A clerk from the Merchants’ Guild arrives with a ledger and a stern expression. “Every trader is audited. Show me your books.”',
    choices: [
      { label: 'Hand over honest books', outcome: { text: 'Dull, but clean. He stamps your license.', unlocks: { flags: [{ flag: 'guild_audit_clean' }] } } },
      { label: 'Bribe the clerk (80 gold)', cost: { gold: 80 }, outcome: { text: 'The books are “lost”. The clerk is suddenly very friendly.' } },
    ],
  },
];

// Never shown: it only marks the page where the run concludes (the Epilogue appears there).
export const ENDPOINT = { id: 'endpoint', beat_type: 'main_endpoint', page_range: { min: 100, max: 100 } };