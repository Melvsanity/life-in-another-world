// src/content/story/random_events/vil_cloverleaf/re_danger.js
// Page range: the Cloverleaf window in story/world.js LOCATIONS (no `zone` or `phase` needed here).
// Cloverleaf danger events (danger level: Low). Repeatable. Gated on vil_cloverleaf_enter by `location`.
// A choice with `requires` only shows if that rumor flag is set (see re_rumor.js). Where the script gave "(small)" gold
// with no number, it is 10 g (small band 5-20 g).
import { defineEvents } from '../../define';

export const CLOVERLEAF_DANGER = defineEvents({ location: 'cloverleaf', category: 'danger' }, [
  {
    // NOTE: no choice here costs anything, so the validator warns "no penalty path". Give a failure a small penalty
    // (e.g. soul_delta: '-small') or move it to filler.
    id: 're_cloverleaf_suspicious_stray_dog', title: 'The Suspicious Stray Dog',
    text: 'A stray village dog approaches you, sniffing the air. It suddenly fixes its eyes on you and lets out a low, uneasy growl, seemingly sensing something unnatural within your body.',
    choices: [
      { 
        label: 'Toss it some dried meat', outcome: { text: 'You toss it a piece of dried meat. Distracted by the food, the dog grabs it and trots away.' } 
      },
      {
        label: 'Intimidate the dog', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You release a faint trace of your predatory nature. The dog tucks its tail and quickly runs away.', exp: 'medium' },
        on_failure: { text: 'Your attempt only makes the dog bark wildly, attracting curious stares from nearby villagers before it finally runs off.' },
      },
      { label: 'Stay still and look away', requires: { flags: ['lore_parasiteslime_heard'] }, outcome: { text: 'The rookie’s tale comes back to you: animals can smell what doesn’t belong. You lower your eyes and stay perfectly calm, letting your host’s scent do the talking. The dog sniffs once, loses interest, and wanders off.', exp: 'medium' } },
    ],
  },
  {
    id: 're_cloverleaf_spider_on_forest_road', title: 'Spider on the Forest Road',
    text: 'Walking along the forest road with your pack, you notice thick pale webs strung across the path ahead. A Venomfang Spider drops from the branches, its fangs dripping as it blocks the way.',
    choices: [
      {
        label: 'Fight it off', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You swing your pack and knock it back, then finish it before it can recover. You collect its venom sac before moving on.', gold_delta: 15, exp: 'medium' },
        on_failure: { text: 'It slips past your guard and bites your arm before scuttling away. You expel a portion of your essence into the wound, burning the venom out.', soul_delta: '-small' },
      },
      {
        label: 'Use a Basic Light Scroll', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You read the scroll and the flash drives the spider into the trees. You pass through safely.', exp: 'medium' },
        on_failure: { text: 'The flash only enrages it. It bites your leg, and you pay a village healer to treat the swelling.', gold_delta: -10 },
      },
      { label: 'Skirt the thick webs', requires: { flags: ['lore_venomfangnest_heard'] }, outcome: { text: 'The hunters said the thickest webs mark a nest. You spot where the strands are thinnest, slip around them through the brush, and leave the spider guarding an empty road.', exp: 'medium' } },
    ],
  },
  {
    id: 're_cloverleaf_howl_on_forest_road', title: 'Howl on the Forest Road',
    text: 'Dusk settles over the forest road as you head back toward the village. A low howl rolls through the trees, and a shaggy, wolf-like beast steps onto the path ahead, yellow eyes fixed on your pack. Footsteps echo somewhere behind you.',
    choices: [
      {
        label: 'Stand your ground', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You plant your feet and shove it back with your pack. It hesitates, and a passing adventurer arrives to drive it off. He nods at you and walks on.', exp: 'medium', gold_delta: 10 },
        on_failure: { text: 'The beast knocks you down and claws your shoulder before the adventurer scares it away. You expel a portion of your essence to close the wound.', soul_delta: '-small' },
      },
      {
        label: 'Mask your scent with a Basic Scent-Masking Potion', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You crack open the potion and splash it on your cloak. The beast loses interest and slips back into the trees.', exp: 'medium' },
        on_failure: { text: 'The smell only draws it closer. The adventurer drives it off, but your potion is wasted and he charges a small fee for the rescue.', gold_delta: -8 },
      },
      { label: 'Back toward open ground', requires: { flags: ['lore_howlingatdusk_heard'] }, outcome: { text: 'The hunters said whatever howls out here prefers to hunt where it can’t be seen. You back slowly into the open field beside the road, where the beast has no cover. It watches a moment, then slinks away.', exp: 'medium' } },
    ],
  },
  {
    id: 're_cloverleaf_prowler_on_forest_road', title: 'Prowler on the Forest Road',
    text: 'Walking past a farm along the forest road, you hear a farmer shouting from his fence. Something is creeping out of the treeline toward his pen, and the animals are screaming. A lean, shadowy beast pauses when it spots you and your pack.',
    choices: [
      {
        label: 'Drive it off', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You hold your ground and wave your pack until the beast slinks back into the trees. The farmer thanks you with a few coins.', exp: 'medium', gold_delta: 10 },
        on_failure: { text: 'It lunges and rakes your arm before fleeing. You expel a portion of your essence to seal the wound.', soul_delta: '-small' },
      },
      {
        label: 'Set a Basic Beast-Ward Scroll', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You place the scroll at the fence post and the ward flares to life. The beast backs away, and the grateful farmer buys two more scrolls from you.', gold_delta: 36, exp: 'small' },
        on_failure: { text: 'You misplace the scroll and the ward flickers out. The beast steals a chicken and flees, and you give the farmer a replacement scroll for free.', gold_delta: -12 },
      },
      { label: 'Check the fence for a gap', requires: { flags: ['lore_missinglivestock_heard'] }, outcome: { text: 'You remember the hoofprints that led out and never came back. You find a loose board where the beast has been slipping in, and you wedge it shut before it can return. The farmer gives you a coin for the sharp eye.', exp: 'small', gold_delta: 10 } },
    ],
  },
]);