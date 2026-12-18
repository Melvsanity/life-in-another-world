// src/content/story/main_story.js
// Main story beats. IDs: intro_N (variations), checkpoint_N, endpoint. The scene name lives in `title`.
//
//  INTROS       One is picked at random at the start of every run and always plays on page 1.
//  CHECKPOINTS  Each has a `page_range: { min, max }`. A page is rolled inside the range when the run starts, so
//               the checkpoint appears on a random page of its range and is guaranteed to appear by `max`.
//               Keep them in story order (ranges may touch or overlap; order is still kept).
//  ENDPOINT     A single event, always last. It also has a `page_range`, rolled the same way.
//
// Costs live on choices as `cost: { gold?, soul? }`. Every choice set MUST contain at least one free choice.
// Event shape: flat ({ text, choices }) or node graph ({ nodes: [...] }).

export const INTROS = [
  {
    id: 'intro_1', title: 'The Wounded Peddler', beat_type: 'main_intro',
    nodes: [
      {
        id: 'start', image: '/assets/BannerFallback.png',
        text: 'You find a dying peddler sprawled beside a deserted road. His cart lies overturned, its contents scattered across the dirt. Bandits, or something worse, took nearly everything.\n\nHis life force flickers. A convenient vacancy.',
        choices: [
          { label: 'Take the body', outcome: { text: 'You enter the failing body, assimilating its memories as you seize control.', goto: 'stock' } },
        ],
      },
      {
        id: 'stock', screen_break: true,
        text: 'Among the scattered belongings, a few potions and magical scrolls survived, along with a small pouch of gold.\n\nThe peddler’s memories show what such goods are worth. A merchant earns gold, hears every rumor and draws no suspicion. A sensible way to survive here.',
        choices: [
          { label: 'Materialize supplies', outcome: { text: 'You spend 10 Soul Essence to materialize potions and scrolls, and your reserves thin out.\n\nWith your stock ready and the road ahead, your life as a merchant begins.', soul_delta: -10 } },
        ],
      },
    ],
  },
  {
    id: 'intro_2', title: 'The Sleeping Merchant', beat_type: 'main_intro',
    nodes: [
      {
        id: 'start', image: '/assets/BannerFallback.png',
        text: 'You find a merchant sleeping beside a dying campfire. His caravan stopped here after a profitable trip, and he celebrated a little too enthusiastically.\n\nExhaustion and drink have loosened his hold on his own body. Careless of him.',
        choices: [
          { label: 'Take the body', outcome: { text: 'You slip into the sleeping body, assimilating memories of trade, familiar roads and valuable goods.', goto: 'stock' } },
        ],
      },
      {
        id: 'stock', screen_break: true,
        text: 'His pack holds herbs, potions and magical scrolls, plus a pouch of gold.\n\nHis memories are full of customers and easy profit. Keeping up the trade is the simplest way to earn gold and learn how this world works.',
        choices: [
          { label: 'Materialize supplies', outcome: { text: 'You spend 10 Soul Essence to materialize extra potions and scrolls, and the glow in you dims.\n\nMorning approaches. The caravan will soon leave, and so will you.', soul_delta: -10 } },
        ],
      },
    ],
  },
  {
    id: 'intro_3', title: 'The Wounded Porter', beat_type: 'main_intro',
    nodes: [
      {
        id: 'start', image: '/assets/BannerFallback.png',
        text: 'You find a wounded porter crawling away from a dungeon entrance. The adventuring party is gone, leaving broken gear and scattered supplies behind.\n\nHis life force is fading, and nobody is coming back for him. How thoughtful.',
        choices: [
          { label: 'Take the body', outcome: { text: 'You enter the failing body, assimilating memories of the expedition and the trade that feeds on adventurers.', goto: 'stock' } },
        ],
      },
      {
        id: 'stock', screen_break: true,
        text: 'His backpack holds potions, magical scrolls, salvaged goods and a small pouch of gold from earlier expeditions.\n\nHis memories point to a simple opportunity. Adventurers always need supplies, and selling to them pays well and gives you a reason to travel.',
        choices: [
          { label: 'Materialize supplies', outcome: { text: 'You spend 10 Soul Essence to materialize more potions and scrolls, and your reserves sag.\n\nThe nearest settlement is down the road. Someone there needs what you sell.', soul_delta: -10 } },
        ],
      },
    ],
  },
];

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

export const ENDPOINT = {
  id: 'endpoint', title: 'The Season’s End', beat_type: 'main_endpoint', page_range: { min: 100, max: 100 },
  text: 'The season’s last market day. Lamps lit, stall packed, and the host’s body starting to fail under you. The harvest is near. The ledger, at least, is balanced.',
  choices: [{ label: 'Close the ledger', outcome: { text: 'You close the ledger. Time to collect.' } }],
};