// src/content/story/random_events/re_0_global_filler.js
// GLOBAL fillers (repeatable): no `phase`, so they are eligible the whole run. They scale with progression:
// gold and exp are tier names ('small' / 'medium' / 'large'; a leading '-' negates), there is no `cost`, and the text
// names no item grades or prices. Soul on a repeatable event is a raw number (5 / 10), never a tier.
// Anything priced in real gold belongs in a phase file (re_1_early_filler.js and so on).
import { defineEvents } from '../define';

export const GLOBAL_FILLER_EVENTS = defineEvents({ category: 'filler' }, [
  {
    id: 're_global_stalled_cart_helpers', title: 'The Stalled Cart',
    text: 'A merchant’s cart sits crooked on the road, one wheel off its axle and sacks of grain spilled across the dirt. The merchant is red-faced and worn out from trying to lift it alone. He asks if you can lend a hand or spare something to keep him going.',
    choices: [
      { label: 'Offer him a restorative', outcome: { text: 'You hand over something to bring his strength back. He drains it, thanks you, and sets back to work on the wheel.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Help lift the cart', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You heave the cart up while he slides the wheel back on. Grateful, he pays you for your trouble.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'The cart is heavier than it looks, and you strain your back before giving up. He thanks you anyway and calls for a passing carter.' },
      },
      { label: 'Wish him luck', outcome: { text: 'You nod and keep walking. His grumbling follows you down the road.' } },
    ],
  },
]);