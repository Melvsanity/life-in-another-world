// src/content/story/random_events/re_1_early_one_time.js
// EARLY one-time events: Soul fillers and the ferry stat event. Each excludes itself on its own flag.
// Phase ['early', 'mid'] (see re_1_early_filler.js for the pricing rules).
// TODO (stat events): failure should also apply a temporary -1 (needs the timed-debuff feature).
import { defineEvents } from '../define';

export const EARLY_ONE_TIME_EVENTS = defineEvents({ phase: ['early', 'mid'], category: 'one_time' }, [
  // ── Soul Essence fillers ──
  {
    id: 're_global_roadside_companion', title: 'The Roadside Companion',
    exclude: { flags: [{ flag: 'filler_companion_met' }] },
    text: 'A woman in a faded traveling cloak leans against a tree at the edge of the road. She looks you over with a practiced, easy smile. For a modest fee, she says, she could offer a little company behind the trees, away from the wind and from prying eyes.',
    choices: [
      { label: 'Pay her fee', cost: { gold: 25 }, outcome: { text: 'You hand over the coins. She takes your hand and leads you into the shade of the trees. When you step back onto the road, the sun has shifted, and your essence feels fuller.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_companion_met' }] } } },
      {
        label: 'Haggle the price', cost: { gold: 15 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'Your charm earns you a discount and a wink. She leads you into the trees, and you return lighter in coin but fuller in essence.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_companion_met' }] } },
        on_failure: { text: 'She laughs and says your pockets are lighter than your words. She returns to her tree, no offense taken.', gold_delta: 15 },
      },
      { label: 'Decline politely', outcome: { text: 'You tip your head and continue down the road. She shrugs and goes back to waiting.' } },
    ],
  },
  {
    id: 're_global_campfire_widow', title: 'The Campfire Widow',
    exclude: { flags: [{ flag: 'filler_widow_met' }] },
    text: 'Smoke curls from a small campfire beside a broken-down wagon. A woman in her thirties stirs a pot, her wedding ring hanging from a cord around her neck. Her husband’s grave marker leans against the wagon wheel. She says the nights have been long and quiet since the road took him, and she offers you a seat and a warm meal.',
    choices: [
      {
        label: 'Sit and share her meal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You trade stories until the fire burns low. She reaches for your hand, and the rest of the night passes in quiet warmth. By dawn she is smiling, and your essence feels fuller.', soul_delta: 'small', exp: 'small', unlocks: { flags: [{ flag: 'filler_widow_met' }] } },
        on_failure: { text: 'You say the wrong thing about her husband. She goes quiet, and you leave her to the fire with an apology.' },
      },
      { label: 'Sell her a Basic Recovery Potion', outcome: { text: 'You offer a Basic Recovery Potion for her aching back. She pays and thanks you for the kindness.', gold_delta: 8, exp: 'small' } },
      { label: 'Offer condolences and move on', outcome: { text: 'You bow your head and wish her peace. She nods and returns to her pot.' } },
    ],
  },
  {
    id: 're_global_stranded_noblewoman', title: 'The Stranded Noblewoman',
    exclude: { flags: [{ flag: 'filler_noblewoman_met' }] },
    text: 'A lacquered carriage sits tilted at the roadside, one wheel sunk in a ditch. A noblewoman in a travel gown fans herself beside it, while her coachman is nowhere in sight. She eyes you and your pack, clearly unused to waiting.',
    choices: [
      {
        label: 'Flirt while you wait with her', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'Her bored smile turns curious. By the time her coachman returns, her gown is rumpled, her cheeks are flushed, and your essence feels fuller. She presses a coin into your palm with a smirk.', soul_delta: 'small', gold_delta: 10, unlocks: { flags: [{ flag: 'filler_noblewoman_met' }] } },
        on_failure: { text: 'She raises one eyebrow and looks past you as though you were part of the scenery.' },
      },
      { label: 'Sell a Basic Recovery Potion', outcome: { text: 'You offer her a Basic Recovery Potion for the heat. She pays without looking at the price.', gold_delta: 8, exp: 'small' } },
      { label: 'Bow and move on', outcome: { text: 'You bow politely and continue down the road.' } },
    ],
  },
  {
    id: 're_global_fortune_teller', title: 'The Fortune Teller’s Wagon',
    exclude: { flags: [{ flag: 'filler_fortune_met' }] },
    text: 'A wagon draped in violet cloth sits beside the road, smoke curling from a small brazier. A woman with silver bangles beckons you inside. She says she can read your fortune, and then she pauses, studying you a little too closely.',
    choices: [
      { label: 'Pay for a private reading', cost: { gold: 25 }, outcome: { text: 'You hand over the coins. The reading turns into whispered words, then closer touches, and then the curtain falls. When you step out, your essence feels fuller. She watches you leave with a thoughtful look.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_fortune_met' }] } } },
      {
        label: 'Flirt for a free reading', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She laughs and waves away the fee. The reading is brief, the evening is not, and you leave with fuller essence.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_fortune_met' }] } },
        on_failure: { text: 'She says your future is full of wasted coin and sends you off.' },
      },
      { label: 'Politely decline', outcome: { text: 'You decline and move on. She keeps watching you from the wagon steps.' } },
    ],
  },
  // ── Stat event ──
  {
    id: 're_global_stat_ford', title: 'The Cold Ford',
    exclude: { flags: [{ flag: 'stat_ford_done' }] },
    text: 'The bridge is out, and snowmelt rushes across the ford, waist-deep and numbing. A ferryman offers a ride for coin, but the water is the quicker way.',
    choices: [
      {
        label: 'Wade across', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'The cold bites to the bone, but you push through and climb out shaking and alive. Your body feels tougher for it.', stat_delta: { vit: 1 }, exp: 'small', unlocks: { flags: [{ flag: 'stat_ford_done' }] } },
        on_failure: { text: 'The current drags at your legs and the cold seeps deep. You reach the far bank coughing and chilled.', unlocks: { flags: [{ flag: 'stat_ford_done' }] } },
      },
      { label: 'Pay the ferryman', cost: { gold: 10 }, outcome: { text: 'You hand over a few coins and cross dry.' } },
    ],
  },
]);