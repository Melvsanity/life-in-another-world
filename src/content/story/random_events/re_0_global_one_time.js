// src/content/story/random_events/re_0_global_one_time.js
// GLOBAL one-time events: no `phase`, so they are eligible the whole run. They must SCALE with progression: rewards and
// penalties are tier names ('small' / 'medium' / 'large'; a leading '-' negates), there is no `cost`, and nothing is
// priced in real gold. The validator warns about a raw gold_delta or a cost here.
// Stat events: success = +1 permanent. TODO: failure should also apply a temporary -1 (about 5 pages, curable with
// Soul Essence); that needs the timed-debuff feature, so failure only sets the done flag for now.
import { defineEvents } from '../define';

export const GLOBAL_ONE_TIME_EVENTS = defineEvents({ category: 'one_time' }, [
  {
    id: 're_global_stat_boulder', title: 'The Boulder on the Road',
    exclude: { flags: [{ flag: 'stat_boulder_done' }] },
    text: 'A boulder has rolled onto the road, and a line of carts waits behind it. A carter waves you over. "Many hands make light work, friend. Or strong ones do."',
    choices: [
      {
        label: 'Heave it aside', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You set your shoulder to the stone and push until it grinds off the road. The carters cheer, and your arms burn with pride.', stat_delta: { str: 1 }, exp: 'small', unlocks: { flags: [{ flag: 'stat_boulder_done' }] } },
        on_failure: { text: 'It won’t budge, and something pulls in your back. You limp off as the carters find another way.', unlocks: { flags: [{ flag: 'stat_boulder_done' }] } },
      },
      { label: 'Let the carters handle it', outcome: { text: 'You step back and wish them luck. They manage without you.' } },
    ],
  },
  {
    id: 're_global_stat_puzzle', title: 'The Scholar’s Puzzle Box',
    exclude: { flags: [{ flag: 'stat_puzzle_done' }] },
    text: 'A traveling scholar sits on a stump, turning a brass puzzle box in his hands. He grins when he sees your pack. "I’ve carried this for ten years and never opened it. Care to try?"',
    choices: [
      {
        label: 'Try to open it', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'Slide, twist, press. The lid clicks open, and the scholar laughs and shakes your hand. The pattern stays in your mind, sharpening it.', stat_delta: { int: 1 }, exp: 'small', unlocks: { flags: [{ flag: 'stat_puzzle_done' }] } },
        on_failure: { text: 'You fiddle until your head throbs. The box stays shut, and your thoughts feel muddy for the rest of the day.', unlocks: { flags: [{ flag: 'stat_puzzle_done' }] } },
      },
      { label: 'Wish him luck', outcome: { text: 'You decline politely. He shrugs and goes back to his puzzle.' } },
    ],
  },
  {
    id: 're_global_stat_crowd', title: 'The Crossroads Crowd',
    exclude: { flags: [{ flag: 'stat_crowd_done' }] },
    text: 'A crowd has gathered at a crossroads, waiting on a delayed caravan and bored out of their minds. A pie seller points at you. "You look like you’ve got a story. Give us one!"',
    choices: [
      {
        label: 'Tell a story', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You spin a tale of the road, and the crowd hangs on every word. By the end they are cheering, and you feel more at ease with words.', stat_delta: { cha: 1 }, exp: 'small', unlocks: { flags: [{ flag: 'stat_crowd_done' }] } },
        on_failure: { text: 'You lose your thread halfway, and the silence is brutal. Someone coughs. You slink away red-faced and shaken.', unlocks: { flags: [{ flag: 'stat_crowd_done' }] } },
      },
      { label: 'Slip away quietly', outcome: { text: 'You mumble an excuse and melt into the road.' } },
    ],
  },
]);