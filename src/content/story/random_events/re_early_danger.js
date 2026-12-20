// ── Early danger events ──
import { defineEvents } from '../define';

export const EARLY_DANGER_EVENTS = defineEvents({ phase: 'early', category: 'danger' }, [
  {
    id: 're_roadside_thief', title: 'A Roadside Thief',
    text: 'A lean figure steps out from behind a tree, eyeing your pack. “Heavy, isn’t it?”',
    choices: [
      {
        label: 'Stand your ground', stat_check: { stat: 'str', dc: 'easy' },
        on_success: { text: 'He takes one look at your stance and bolts, dropping a few coins in his hurry.', gold_delta: 10, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'He yanks a pouch free and sprints away.', gold_delta: -15 },
      },
      { label: 'Slip him 5 gold', cost: { gold: 5 }, outcome: { text: 'He pockets it and lets you pass.' } },
      { label: 'Take a busier road', outcome: { text: 'You backtrack to a safer route.' } },
    ],
  },
  {
    id: 're_snake_in_grass', title: 'Something in the Grass',
    text: 'A rustle in the grass ahead. A snake lies coiled across the narrow path.',
    choices: [
      {
        label: 'Step past quietly', stat_check: { stat: 'vit', dc: 'easy' },
        on_success: { text: 'You ease past without a sound, and find a dropped pouch in the grass beyond.', gold_delta: 8, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'It strikes at your ankle. The bite stings, and your reserves thin.', soul_delta: -3 },
      },
      { label: 'Use a Basic Antidote (10 gold)', cost: { gold: 10 }, outcome: { text: 'You dose yourself first and walk through without worry.' } },
      { label: 'Wait for it to leave', outcome: { text: 'It slithers off eventually. You lose a little time.' } },
    ],
  },
  {
    id: 're_rotten_bridge', title: 'A Rotten Bridge',
    text: 'The only bridge sags over a ravine, its planks weathered and gapped.',
    choices: [
      {
        label: 'Rush across', stat_check: { stat: 'str', dc: 'easy' },
        on_success: { text: 'The planks groan, but hold. You reach the far side and spot a coin wedged in a gap.', gold_delta: 8, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'A plank snaps. Your pack slips and a few coins scatter into the ravine.', gold_delta: -12 },
      },
      {
        label: 'Test each plank', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'Slow but steady. You find the safe line across, and a traveler on the far bank tips you for the advice.', gold_delta: 10, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'You misjudge one board. It cracks and takes a coin purse with it.', gold_delta: -6 },
      },
      { label: 'Search for another crossing', outcome: { text: 'You find a ford downstream after some wandering.' } },
    ],
  },
  {
    id: 're_fake_injured', title: 'A Convenient Casualty',
    text: 'A man lies by the road clutching his leg. “Help me,” he groans, a little too loudly.',
    choices: [
      {
        label: 'Check his wounds', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'There’s no wound. You catch his hand heading for your belt, and he scrambles away, leaving his own purse behind.', gold_delta: 12, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'You bend close and he lifts a few coins before you notice.', gold_delta: -12 },
      },
      { label: 'Give him a Basic Healing potion (10 gold)', cost: { gold: 10 }, outcome: { text: 'He drinks it with a suspiciously quick recovery and limps off.' } },
      { label: 'Walk past', outcome: { text: 'You pretend not to hear him.' } },
    ],
  },
  {
    id: 're_pushy_toll', title: 'A Pushy Toll',
    text: 'Two men have strung a rope across the path. “Toll road. Ten gold.”',
    choices: [
      {
        label: 'Talk your way through', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You bluster about the guild and they let you through. One of them even buys a trinket off you.', gold_delta: 15, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'They aren’t buying it. The price is now fifteen.', gold_delta: -15 },
      },
      { label: 'Pay the 10 gold toll', cost: { gold: 10 }, outcome: { text: 'They drop the rope and grin.' } },
      { label: 'Take the long way round', outcome: { text: 'The detour is tiring.', soul_delta: -2 } },
    ],
  },
]);