// src/content/story/random_events/vil_cloverleaf/re_rumor.js
// Page range: the Cloverleaf window in story/world.js LOCATIONS (no `zone` or `phase` needed here).
// Cloverleaf rumors: local gossip and lore only. No checks, no rewards. One-time per run: both choices set
// lore_<topic>_heard, which the event excludes itself on. Flags quietly unlock `requires` choices elsewhere.
// Gated on vil_cloverleaf_enter by `location`.
import { defineEvents } from '../../define';

const heard = (topic) => ({ flags: [{ flag: `lore_${topic}_heard` }] });

export const CLOVERLEAF_RUMOR = defineEvents({ location: 'cloverleaf', category: 'rumor' }, [
  {
    id: 're_cloverleaf_rumor_puppet_slime', title: 'Whispers of the Puppet Slime',
    exclude: heard('parasiteslime'),
    text: 'At a corner table in the tavern, a novice adventurer lowers her voice, retelling a story from a retired adventurer in her village. She speaks of a slime that creeps into a sleeping person’s body and takes control, leaving a mindless husk driven only by instinct. Her party snickers, dismissing it as a tale meant to scare rookies.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear the rest of her tale. Just a rookie’s nightmare, surely.', unlocks: heard('parasiteslime') } },
      { label: 'Move on', outcome: { text: 'A tale to scare newcomers. You go about your business.', unlocks: heard('parasiteslime') } },
    ],
  },
  {
    id: 're_cloverleaf_rumor_empty_traps', title: 'Whispers of the Empty Traps',
    exclude: heard('emptytraps'),
    text: 'Near the village square, two hunters compare notes over their mugs. Several of their traps in the forest have been found sprung and empty, with no blood and no tracks. They suspect a beast is growing bolder near the old logging trail, and talk of buying Scent-Masking Potions and Beast-Ward Scrolls before heading back out.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You catch a few more details as they talk.', unlocks: heard('emptytraps') } },
      { label: 'Move on', outcome: { text: 'Hunters always have something to complain about. You leave them to it.', unlocks: heard('emptytraps') } },
    ],
  },
  {
    id: 're_cloverleaf_rumor_pale_webs', title: 'Whispers of the Pale Webs',
    exclude: heard('venomfangnest'),
    text: 'Outside the tavern, a few hunters exchange stories about strange webs appearing deeper in the forest. Some claim the webs are unusually thick, while others mention finding small puncture wounds and swollen limbs on those who wander too close. One of them mutters that a good Antidote is worth more than a good sword out there.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the strange webs and the hunters’ encounters.', unlocks: heard('venomfangnest') } },
      { label: 'Move on', outcome: { text: 'Sounds like another forest creature causing trouble. You leave them to their conversation.', unlocks: heard('venomfangnest') } },
    ],
  },
  {
    // Also unlocks the "Pile on the firewood" choice in the global danger event Howling at the Campfire.
    id: 're_cloverleaf_rumor_howling_at_dusk', title: 'Whispers of the Howling at Dusk',
    exclude: heard('howlingatdusk'),
    text: 'While passing by the tavern, you overhear a few hunters discussing strange howls coming from deeper within the forest. Some say they sound like wolves, though others insist whatever makes them is far too large.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the strange howls and where they were heard.', unlocks: heard('howlingatdusk') } },
      { label: 'Move on', outcome: { text: 'Wolves, or something worse. Either way, it’s not your problem today. You continue on your way.', unlocks: heard('howlingatdusk') } },
    ],
  },
  {
    id: 're_cloverleaf_rumor_missing_livestock', title: 'Whispers of the Missing Livestock',
    exclude: heard('missinglivestock'),
    text: 'While passing through the village square, you overhear two farmers discussing livestock that have gone missing overnight. They mention finding hoofprints leading toward the forest, but none returning.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the missing animals and the strange tracks.', unlocks: heard('missinglivestock') } },
      { label: 'Move on', outcome: { text: 'Livestock going missing near a monster-infested forest hardly sounds surprising. You carry on.', unlocks: heard('missinglivestock') } },
    ],
  },
  {
    id: 're_cloverleaf_rumor_broken_sword', title: 'Whispers of the Broken Sword',
    exclude: heard('brokensword'),
    text: 'While passing by the tavern, you overhear two adventurers discussing a broken sword found near an old hunting trail. Its blade was snapped in half, but there were no signs of a struggle or its owner’s body.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about where the sword was found and who might have owned it.', unlocks: heard('brokensword') } },
      { label: 'Move on', outcome: { text: 'Adventurers lose their equipment all the time. You pay little attention and continue on your way.', unlocks: heard('brokensword') } },
    ],
  },
]);