// ── Late filler events ──
import { defineEvents } from '../define';

export const LATE_FILLER_EVENTS = defineEvents({ phase: 'late', category: 'filler' }, [
  {
    id: 're_bulk_order', title: 'A Bulk Order',
    text: 'A caravan master wants two Standard Stamina potions for his drivers. “Quote me a good price.”',
    choices: [
      { label: 'Sell at the base price (60 gold)', outcome: { text: 'He counts out the coins and moves on.', gold_delta: 60, soul_delta: 5, exp: 'small' } },
      {
        label: 'Push for 85 gold', stat_check: { stat: 'cha', dc: 'hard' },
        on_success: { text: 'You stress the shortage on the road. He pays with a sigh.', gold_delta: 85, soul_delta: 10, exp: 'medium' },
        on_failure: { text: 'He finds another seller down the line.' },
      },
      { label: 'Decline', outcome: { text: 'He nods and walks on.' } },
    ],
  },
  {
    id: 're_strange_relic', title: 'A Strange Relic',
    text: 'A dockhand shows you an odd, ornate trinket he found in a crate. “Worth anything?”',
    choices: [
      {
        label: 'Appraise it carefully', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'It’s genuine. You broker a sale to a collector and take a cut.', gold_delta: 55, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'You can’t tell. He shrugs and pockets it again.' },
      },
      { label: 'Offer a quick flat price', outcome: { text: 'He takes the deal, and you pass the trinket on at a small profit.', gold_delta: 15, soul_delta: 5, exp: 'small' } },
      { label: 'Wave it away', outcome: { text: 'Not your business.' } },
    ],
  },
  {
    id: 're_eager_student', title: 'A Student of Magic',
    text: 'A young scholar tails you down the road. “Please, I need to understand how scrolls are made.”',
    choices: [
      {
        label: 'Teach a lesson', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'Your explanation clicks. She leaves glowing with gratitude, presses a few coins on you, and something fills you in return.', gold_delta: 20, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'Your explanation goes in circles and she leaves unconvinced.' },
      },
      { label: 'Sell her a Basic scroll (6 gold)', outcome: { text: 'She pays gladly and runs off to try it.', gold_delta: 6, soul_delta: 5, exp: 'small' } },
      { label: 'Send her away', outcome: { text: 'She slumps, but doesn’t argue.' } },
    ],
  },
  {
    id: 're_rival_merchant', title: 'A Rival at the Roadside',
    text: 'A rival merchant sets up beside you, eyeing your wares. “Plenty of road for both of us, hm?”',
    choices: [
      {
        label: 'Propose a joint deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You split a bulk order and both profit.', gold_delta: 50, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'He smiles, but declines. You keep your distance.' },
      },
      {
        label: 'Study his methods', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You note his pricing and his tricks. Useful, and you resell a few of his leftovers.', gold_delta: 15, soul_delta: 5, exp: 'medium' },
        on_failure: { text: 'He catches you looking and shifts his goods out of view.' },
      },
      { label: 'Ignore him', outcome: { text: 'You go about your business.' } },
    ],
  },
  {
    id: 're_heavy_cargo', title: 'Heavy Cargo',
    text: 'A dockhand struggles with a chest on a loading ramp. “Quick hands, quick pay.”',
    choices: [
      {
        label: 'Help lift', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You get it up the ramp. He pays well.', gold_delta: 35, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'It slides back down. He waves you off, irritated.' },
      },
      { label: 'Hold the ropes steady', outcome: { text: 'Easy work, modest pay.', gold_delta: 10, soul_delta: 5, exp: 'small' } },
      { label: 'Walk on', outcome: { text: 'You leave him to it.' } },
    ],
  },
]);