// src/content/story/random_events/re_0_global_rumor.js
// GLOBAL rumors: no `phase`, so they are eligible the whole run. Rumors have no rewards and no checks; each choice
// sets its lore flag, and the event excludes itself on it. Cloverleaf's own rumors live in vil_cloverleaf/.
import { defineEvents } from '../define';

const heard = (topic) => ({ flags: [{ flag: `lore_${topic}_heard` }] });

export const GLOBAL_RUMOR_EVENTS = defineEvents({ category: 'rumor' }, [
  {
    id: 're_global_rumor_palewoman', title: 'Whispers of the Pale Woman',
    exclude: heard('palewoman'),
    text: 'At a roadside rest stop, two drovers talk in low voices about a beautiful woman who waits alone along the quiet stretches of the road. One swears a friend followed her into the trees and came back with deep gashes and no memory of why. The other says her shadow never matched her body.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You catch a few more details about where she was seen and how she smiled.', unlocks: heard('palewoman') } },
      { label: 'Move on', outcome: { text: 'Probably a story to scare travelers into paying for escorts. You go about your business.', unlocks: heard('palewoman') } },
    ],
  },
  {
    id: 're_global_rumor_tollgang', title: 'Whispers of the Toll Gang',
    exclude: heard('tollgang'),
    text: 'A tired carter grumbles to a passing peddler about bandits who block the road with a fallen tree and an axe. He says the leader is polite about it, and they work with a woman who lures travelers off the road. Pay the toll or lose everything, he says, and never follow a stranger into the woods.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about where the gang strikes and how many there are.', unlocks: heard('tollgang') } },
      { label: 'Move on', outcome: { text: 'Bandits are a fact of the road. You adjust your pack and keep walking.', unlocks: heard('tollgang') } },
    ],
  },
  {
    id: 're_global_rumor_redlantern', title: 'Whispers of the Red Lantern Inn',
    exclude: heard('redlantern'),
    text: 'A caravan guard leans on his spear and tells a few merchants about a ruined inn that shows a candle in its window at night, though no roof has stood there in years. Men who enter, he says, wake at dawn on bare floorboards, pale and shaky, with a smile they cannot explain.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the ruined inn and the red robe the owner wears.', unlocks: heard('redlantern') } },
      { label: 'Move on', outcome: { text: 'A ghost story to keep guards awake. You leave them to it.', unlocks: heard('redlantern') } },
    ],
  },
  {
    id: 're_global_rumor_wayshrine', title: 'Whispers of the Glowing Shrine',
    exclude: heard('wayshrine'),
    text: 'A pilgrim in grey robes tells a few travelers that the old wayshrines of Astrae glow when something unnatural passes. Most people only feel a warm tingle, she says, but she once saw a man collapse at a crossroads shrine, clutching his chest as if something had been pulled out of him.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the runes and the offerings pilgrims leave.', unlocks: heard('wayshrine') } },
      { label: 'Move on', outcome: { text: 'Pilgrims see the goddess in everything. You continue on your way.', unlocks: heard('wayshrine') } },
    ],
  },
  {
    id: 're_global_rumor_wisps', title: 'Whispers of the Wisp Lights',
    exclude: heard('wisps'),
    text: 'Around a roadside fire, a few travelers trade stories about blue lights that drift between the trees at dusk and hum a sweet tune. One says they feel like a warm hand tugging you off the road. Another says a bright flash is all it takes to scare them away.',
    choices: [
      { label: 'Listen closer', outcome: { text: 'You hear a few more details about the humming and what happened to those who followed.', unlocks: heard('wisps') } },
      { label: 'Move on', outcome: { text: 'Swamp gas and tired eyes. You leave them to their fire.', unlocks: heard('wisps') } },
    ],
  },
]);