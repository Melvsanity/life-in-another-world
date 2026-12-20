// Chained Tale sample: "The Rookie Adventurer" (3 acts, 3 nodes each).
// Only Act I is sold (price). Acts II and III have `chain_head` pointing at Act I and no price, so buying
// Act I unlocks the whole chain. Each act is gated on the previous act's flag and excludes itself once done,
// because tales can otherwise repeat within a run. Flags are per-run, so the chain plays out inside one run.

// ── Act I (HEAD): the only purchasable entry ──
export const TALE_ROOKIE_1 = {
  id: 'tale_rookie_1', title: 'A Shiny New Breastplate', icon: '🗡️',
  chain_title: 'The Rookie Adventurer', // shown in the Anthology instead of the Act I title
  act: 1,
  price: 40,
  gate: { page: { min: 2, max: 90 } }, // a chain entry must stop being eligible by 90% of the run (PACING_CONFIG.chainEntryLimit)
  exclude: { flags: [{ flag: 'rookie_1_done' }] },
  nodes: [
    {
      id: 'start',
      text: 'A young woman clanks up to your stall in a breastplate so new it still has the price tag on. “I’m Tessa. Day one of my adventuring career. I need a map of the Greywood.”',
      choices: [
        { label: 'Sell her an honest map', outcome: { text: 'You charge a fair price. Tessa counts her coins twice and beams.', gold_delta: 5, goto: 'trouble' } },
        { label: 'Sell her the fancy map, at a markup', outcome: { text: 'She doesn’t haggle. You feel a small pang in your chest, right next to the profit.', gold_delta: 12, goto: 'trouble' } },
      ],
    },
    {
      id: 'trouble', screen_break: true,
      text: 'She is back by evening, muddy and furious. “A goblin snatched the map right out of my hands! I didn’t even draw my sword!”',
      choices: [
        {
          label: 'Help her chase the thief', stat_check: { stat: 'str', dc: 'easy' },
          on_success: { text: 'You catch the goblin by the collar. It coughs up the map and a few stolen coins.', gold_delta: 8, goto: 'resolve' },
          on_failure: { text: 'The goblin is faster than you hoped. You limp back with grass in your hair.', soul_delta: -2, goto: 'resolve' },
        },
        { label: 'Tell her to watch her pockets next time', outcome: { text: 'She nods, red-faced, and writes it down in a tiny notebook.', goto: 'resolve' } },
      ],
    },
    {
      id: 'resolve',
      text: 'Tessa straightens her dented breastplate. “I’ll try again tomorrow. Thank you. Really.”',
      choices: [
        { label: 'Wish her luck', outcome: { text: '“Luck is for people with a plan,” she says. “But I’ll take it.”', soul_delta: 2, unlocks: { flags: [{ flag: 'rookie_met' }, { flag: 'rookie_1_done' }] } } },
        { label: 'Give her a lucky charm', cost: { gold: 5 }, outcome: { text: 'You press a small carved charm into her palm. She holds it like it might break.', soul_delta: 4, unlocks: { flags: [{ flag: 'rookie_met' }, { flag: 'rookie_has_charm' }, { flag: 'rookie_1_done' }] } } },
      ],
    },
  ],
};

// ── Act II (member): needs Act I done ──
export const TALE_ROOKIE_2 = {
  id: 'tale_rookie_2', title: 'The Cellar Job', icon: '🗡️',
  chain_head: 'tale_rookie_1', act: 2,
  gate: { flags: [{ flag: 'rookie_met' }] },
  exclude: { flags: [{ flag: 'rookie_2_done' }] },
  nodes: [
    {
      id: 'start',
      text: 'Tessa is back, a little less shiny and a little more dented. “First paying job! A tavern cellar full of giant rats. I need supplies, and a second opinion.”',
      choices: [
        { label: 'Sell her rat bait and a torch', outcome: { text: 'You bundle the supplies. She tucks them away like treasure.', gold_delta: 6, goto: 'descent' } },
        { label: 'Tell her to skip the cellar', outcome: { text: '“Everyone starts somewhere,” she says. “Even in a cellar.”', goto: 'descent' } },
      ],
    },
    {
      id: 'descent', screen_break: true,
      text: 'She comes back with a torn sleeve and a grin, three rat tails on a string. “Worked! Mostly. One bit me, and something in the back was growling.”',
      choices: [
        { label: 'Hand her the lucky charm back', requires: { flags: ['rookie_has_charm'] }, outcome: { text: 'She tightens her grip on it. “It growled less when I held this. I swear.”', soul_delta: 3, goto: 'reward' } },
        {
          label: 'Bandage her arm', stat_check: { stat: 'int', dc: 'easy' },
          on_success: { text: 'Clean wrap, neat knot. She flexes her arm and stares at it, impressed.', soul_delta: 2, goto: 'reward' },
          on_failure: { text: 'The bandage ends up on backwards. She wears it anyway, out of politeness.', goto: 'reward' },
        },
        { label: 'Laugh it off and offer her tea', outcome: { text: 'She laughs for the first time that day.', goto: 'reward' } },
      ],
    },
    {
      id: 'reward',
      text: 'The tavern keeper pays her in coins and a free meal. Tessa pushes a few coins across your counter. “For the supplies. And the advice.”',
      choices: [
        { label: 'Take the coins', outcome: { text: 'Business is business. She seems relieved you took them.', gold_delta: 10, unlocks: { flags: [{ flag: 'rookie_2_done' }] } } },
        { label: 'Wave the coins away', outcome: { text: '“Spend it on better armor,” you tell her. She hesitates, then nods.', soul_delta: 4, unlocks: { flags: [{ flag: 'rookie_2_done' }, { flag: 'rookie_trusts_you' }] } } },
      ],
    },
  ],
};

// ── Act III (member): needs Act II done ──
export const TALE_ROOKIE_3 = {
  id: 'tale_rookie_3', title: 'Her First Real Quest', icon: '🗡️',
  chain_head: 'tale_rookie_1', act: 3,
  chain_end: true, // reaching this event concludes the chain
  gate: { flags: [{ flag: 'rookie_2_done' }] },
  exclude: { flags: [{ flag: 'rookie_3_done' }] },
  nodes: [
    {
      id: 'start',
      text: 'Tessa strides into your stall in patched leather and a battered sword. The breastplate is gone. “The guild posted a real quest. Escort a caravan to the next town. I need to stock up for the road.”',
      choices: [
        { label: 'Sell her a full travel kit', outcome: { text: 'You pack rope, rations and a spare bowstring. She pays without checking the price.', gold_delta: 12, goto: 'board' } },
        { label: 'Offer to look over her contract', outcome: { text: 'You squint at the fine print. She watches like a student at a lecture.', goto: 'board' } },
      ],
    },
    {
      id: 'board', screen_break: true,
      text: 'The contract has a clause she missed: she pays for any lost cargo out of her own pocket. “Is that normal?” she whispers.',
      choices: [
        {
          label: 'Argue the clause away', stat_check: { stat: 'cha', dc: 'easy' },
          on_success: { text: 'The guild clerk blinks, sighs, and strikes the clause. Tessa stares at you like you performed magic.', soul_delta: 3, goto: 'farewell' },
          on_failure: { text: 'The clerk isn’t moved. Tessa signs anyway, jaw set. “I’ll just be careful.”', goto: 'farewell' },
        },
        { label: 'Tell her to sign and be careful', outcome: { text: 'She signs. Her hand barely shakes.', goto: 'farewell' } },
      ],
    },
    {
      id: 'farewell',
      text: 'The caravan rolls out at dawn. Tessa waves from the back of the lead wagon, small and bright against the road.',
      choices: [
        { label: 'Wave back and go about your day', outcome: { text: 'You wave until the wagon is a dot. Then you turn back to your stall and sell a few trinkets.', gold_delta: 8, unlocks: { flags: [{ flag: 'rookie_3_done' }] } } },
        { label: 'Slip her a final coin pouch', cost: { gold: 10 }, outcome: { text: 'She sees it, tries to refuse, and laughs when you shake your head. Years from now, travelers may speak of her.', soul_delta: 6, unlocks: { flags: [{ flag: 'rookie_3_done' }, { flag: 'rookie_legend' }] } } },
      ],
    },
  ],
};