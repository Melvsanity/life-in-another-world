// ── Late danger events ──
import { defineEvents } from '../define';

export const LATE_DANGER_EVENTS = defineEvents({ phase: 'late', category: 'danger' }, [
  {
    id: 're_organized_ambush', title: 'An Organized Ambush',
    text: 'Armed figures step out from both sides of the road. A scarred leader lifts a hand. “Pack down. Now.”',
    choices: [
      {
        label: 'Fight through', stat_check: { stat: 'str', dc: 'hard' },
        on_success: { text: 'You break their line and take a purse from the one who fell.', gold_delta: 60, soul_delta: 10, exp: 'medium' },
        on_failure: { text: 'They overwhelm you and strip your pack.', gold_delta: -50, soul_delta: -5 },
      },
      {
        label: 'Break for cover', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You crash through the brush and lose them, then find a dropped pouch.', gold_delta: 20, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'They catch you and take what they can.', gold_delta: -30 },
      },
      { label: 'Pay the leader 60 gold', cost: { gold: 60 }, outcome: { text: 'He weighs the coins and waves you through.' } },
      { label: 'Drop your pack and run', outcome: { text: 'You abandon part of your stock and sprint.', gold_delta: -35 } },
    ],
  },
  {
    id: 're_tainted_spring', title: 'A Tainted Spring',
    text: 'Thirst drives you to a spring that smells of rot. A thin film shimmers on the surface.',
    choices: [
      {
        label: 'Drink anyway', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'Your stomach lurches, but settles. Something in the silt glints.', gold_delta: 15, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'You are violently ill, and your reserves drain.', soul_delta: -6 },
      },
      { label: 'Use a Standard Antidote (28 gold)', cost: { gold: 28 }, outcome: { text: 'You drink in peace.' } },
      {
        label: 'Search for a clean source', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'Following the animal tracks, you find clear water and a lost traveler who rewards you for the directions.', gold_delta: 12, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'You wander for a long while, thirsty and tired.', soul_delta: -3 },
      },
    ],
  },
  {
    id: 're_wolf_pack', title: 'Wolves on the Road',
    text: 'Low growls rise from the treeline. A pack is circling, patient and lean.',
    choices: [
      {
        label: 'Outrun them', stat_check: { stat: 'vit', dc: 'hard' },
        on_success: { text: 'You reach the road ahead with the pack still baying behind. A grateful drover pays for the warning.', gold_delta: 30, soul_delta: 10, exp: 'medium' },
        on_failure: { text: 'You drop part of your pack and a few bites take their toll.', gold_delta: -40, soul_delta: -4 },
      },
      {
        label: 'Hold a narrow pass', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You break their charge and skin the fallen for a few pelts.', gold_delta: 25, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'They get past your guard before you drive them off.', soul_delta: -5 },
      },
      { label: 'Read a Standard Beast-Ward scroll (35 gold)', cost: { gold: 35 }, outcome: { text: 'A pale glow drives them back into the trees.' } },
    ],
  },
  {
    id: 're_forged_contract', title: 'A Generous Contract',
    text: 'A well-dressed agent offers a large standing order, but the contract he waves is thick with fine print.',
    choices: [
      {
        label: 'Scrutinize the contract', stat_check: { stat: 'int', dc: 'hard' },
        on_success: { text: 'You catch the forged clause. He pays you to keep quiet.', gold_delta: 70, soul_delta: 10, exp: 'medium' },
        on_failure: { text: 'You miss the trap and sign. The order never comes.', gold_delta: -60 },
      },
      {
        label: 'Counter with your own terms', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'He relents on a smaller, honest deal.', gold_delta: 35, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'He storms off, taking the offer with him.' },
      },
      { label: 'Refuse to sign', outcome: { text: 'He shrugs and leaves, still smiling.' } },
    ],
  },
  {
    id: 're_protection_shakedown', title: 'The Protection Fee',
    text: 'Three toughs lean on your stall. “Nice business. Shame if something happened to it.”',
    choices: [
      {
        label: 'Talk them down', stat_check: { stat: 'cha', dc: 'hard' },
        on_success: { text: 'You flatter, deflect and argue, and they drift off. The stall owner next door tips you for the show.', gold_delta: 25, soul_delta: 10, exp: 'medium' },
        on_failure: { text: 'They tip a crate over for emphasis and take their fee anyway.', gold_delta: -45 },
      },
      { label: 'Pay the 40 gold fee', cost: { gold: 40 }, outcome: { text: 'They count the coins and leave.' } },
      { label: 'Close up early', outcome: { text: 'You pack up and lose a day’s trade.', gold_delta: -15 } },
    ],
  },
]);