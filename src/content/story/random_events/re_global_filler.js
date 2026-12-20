// ── Global filler events ──
import { defineEvents } from '../define';

export const GLOBAL_FILLER_EVENTS = defineEvents({ category: 'filler' }, [
  {
    id: 're_dropped_purse', title: 'A Dropped Purse',
    text: 'A small purse lies in the dust, its string half undone. Nobody else is in sight.',
    choices: [
      { label: 'Pocket a few coins', outcome: { text: 'You take a handful and retie the string. It feels like a fair finder’s fee.', gold_delta: 'small', soul_delta: 5, exp: 'small' } },
      {
        label: 'Look for the owner', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'A scuffed boot print and a dropped glove lead you to a frantic owner. The reward is generous.', gold_delta: 'medium', soul_delta: 10, exp: 'small' },
        on_failure: { text: 'The trail goes cold. You leave the purse where it lies.' },
      },
      { label: 'Leave it alone', outcome: { text: 'Not your purse, not your trouble.' } },
    ],
  },
  {
    id: 're_haggling_traveler', title: 'A Hurried Traveler',
    text: 'A road-weary traveler waves you down. “I need a restorative, and I need it now.”',
    choices: [
      { label: 'Sell at a fair price', outcome: { text: 'He pays without argument and hurries off.', gold_delta: 'small', soul_delta: 5, exp: 'small' } },
      {
        label: 'Name a higher price', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You mention how scarce they are. He winces, then pays up.', gold_delta: 'medium', soul_delta: 10, exp: 'small' },
        on_failure: { text: 'He scoffs and walks away to try his luck elsewhere.' },
      },
      { label: 'Decline politely', outcome: { text: 'He shrugs and moves on.' } },
    ],
  },
  {
    id: 're_unconscious_stranger', title: 'A Stranger by the Road',
    text: 'A traveler lies slumped beside the road, breathing shallowly. He doesn’t stir when you approach.',
    choices: [
      { label: 'Draw a sliver of his essence', outcome: { text: 'It is bitter and thin, but it is something. He never wakes.', soul_delta: 5, gold_delta: 'small', exp: 'small' } },
      {
        label: 'Tend to him', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You loosen his collar and clear his airway. He wakes, groggy, and presses a few coins on you.', gold_delta: 'medium', soul_delta: 10, exp: 'small' },
        on_failure: { text: 'You fuss over him without much effect, and he sleeps on.' },
      },
      { label: 'Walk on', outcome: { text: 'Someone else will find him.' } },
    ],
  },
  {
    id: 're_swapped_stories', title: 'A Talkative Wanderer',
    text: 'A wanderer falls into step beside you, plainly starved for conversation.',
    choices: [
      {
        label: 'Trade stories', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'The talk flows easily, and something warm passes between you. He leaves a few coins for the company.', soul_delta: 10, gold_delta: 'small', exp: 'small' },
        on_failure: { text: 'Your tales fall flat. He drifts off at the next fork.' },
      },
      { label: 'Listen quietly', outcome: { text: 'You pick up a few odd facts and a better sense of the road.', exp: 'small', soul_delta: 5, gold_delta: 'small' } },
      { label: 'Excuse yourself', outcome: { text: 'You nod and quicken your pace.' } },
    ],
  },
  {
    id: 're_stuck_cart', title: 'A Stuck Cart',
    text: 'A cart sits tilted in a rut, its driver red-faced and swearing at the mud.',
    choices: [
      {
        label: 'Put your shoulder to it', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'With a heave and a squelch, the wheel pops free. The driver pays you for your trouble.', gold_delta: 'medium', soul_delta: 10, exp: 'small' },
        on_failure: { text: 'The cart doesn’t budge. You step back, muddy and winded.' },
      },
      { label: 'Call out advice', outcome: { text: 'He ignores most of it, but one tip works. He tosses you a coin.', gold_delta: 'small', soul_delta: 5, exp: 'small' } },
      { label: 'Pass by', outcome: { text: 'You leave him to his mud.' } },
    ],
  },
]);