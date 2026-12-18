// src/content/story/random_events/re_2_mid_filler.js
// MID road fillers (repeatable): written for mid-game difficulty (about 30-60% of the run), with bigger gold than the early
// events. They stay eligible into the late phase: phase ['mid', 'late']. These were the old Travel Gap 1 (ids keep 're_travel1_').
// Price bands: Small 5-24 g, Medium 25-69 g, Large 70-160 g. The engine has no inventory, so an item you give away is valued
// in gold (item list prices) and taken as a `cost`; a failed attempt refunds the difference with gold_delta.
// Soul on a repeatable event is a raw number (5 / 10), never a tier, so it can't be farmed late.
import { defineEvents } from '../define';

export const MID_FILLER_EVENTS = defineEvents({ phase: ['mid', 'late'], category: 'filler' }, [
  {
    id: 're_travel1_mercenary_campfire', title: 'The Mercenary Campfire',
    text: 'A small fire flickers beside the road, its warm glow spilling across a cluster of sleeping tents. A lone mercenary sits near the flames, slowly running a whetstone along her blade. She glances up as you approach and shifts over, leaving space on the log beside her.',
    choices: [
      {
        label: 'Sit with her', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You sit beside her, and the conversation drifts easily from the road to quieter things. As the fire burns low, she leans closer, and the night slips away unnoticed. By dawn, the hunger inside you has settled, and she watches you leave with a soft smile.', soul_delta: 5 },
        on_failure: { text: 'Your joke falls flat, and she gives you a long, unimpressed look. The silence stretches until she yawns, and you take the hint.' },
      },
      { label: 'Sell her squad supplies', outcome: { text: 'You keep your voice low and show her your wares. She picks out a few potions and pays quietly, careful not to wake the others.', gold_delta: 15 } },
      { label: 'Let her be', outcome: { text: 'You nod and continue down the road, the scrape of her whetstone fading behind you.' } },
    ],
  },
  {
    id: 're_travel1_goldcrest_caravan_halt', title: 'The Goldcrest Caravan Halt',
    text: 'Dusk settles over the road as you reach a field where a line of wagons has stopped for the night, a gold-crested banner hanging above the cookfire. A few guards wander over with pouches in hand. Their master stocked nothing for the journey, and the next town is still days away.',
    choices: [
      { label: 'Sell what they need', outcome: { text: 'You hand over a few Basic potions and scrolls. The guards grumble about the prices, but they pay and head back to the fire.', gold_delta: 20 } },
      {
        label: 'Pitch a bulk deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You point out that one wounded guard costs more than a full pack of potions. They pool their coins and clear out half your stock.', gold_delta: 65 },
        on_failure: { text: 'They laugh and say they’ll take their chances on the road. One of them buys a single Basic potion anyway.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_travel1_adventurers_roadside_camp', title: 'The Adventurers’ Roadside Camp',
    text: 'A weary adventuring party has made camp beside the road, packs scattered around a low fire. One of them is wrapping a bandaged arm while another sleeps against a tree. The leader notices your pack and looks up hopefully.',
    choices: [
      { label: 'Sell them potions', outcome: { text: 'You tend to the wounded and collect payment from their shared purse. The leader thanks you before you go.', gold_delta: 35 } },
      {
        label: 'Offer a Healing Bundle', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You suggest two Basic Healing Potions and two Basic Antidotes for the road ahead. They talk it over quietly, then pool every coin they have.', gold_delta: 40 },
        on_failure: { text: 'They decide to rest it off and keep their coins. You leave them to their sleep.' },
      },
    ],
  },
  {
    id: 're_travel1_wandering_peddler', title: 'The Wandering Peddler',
    text: 'Off-key humming drifts around the bend, and a thin peddler appears with a pack nearly as big as he is. He sits on a roadside log and pats the space beside him like you’re old friends.',
    choices: [
      { label: 'Swap goods', outcome: { text: 'You trade a few items at an even rate. Both of you walk away satisfied.', gold_delta: 12 } },
      {
        label: 'Search his pack for a bargain', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'Beneath the chipped crockery, you spot a scroll he doesn’t know the worth of. You trade for it and sell it further down the road.', gold_delta: 30 },
        on_failure: { text: 'The shiny trinket you picked turns out to be painted tin. He pats your shoulder sympathetically.', gold_delta: -10 },
      },
      { label: 'Wish him luck', outcome: { text: 'You wave goodbye, and his humming follows you for a long while.' } },
    ],
  },
  {
    id: 're_travel1_night_watch', title: 'The Night Watch',
    text: 'Beyond the circle of sleeping wagons, a young driver sits wrapped in a blanket, watching the stars. The camp is quiet except for the crackle of the dying fire. She notices you at the edge of the light and gives you a tired smile.',
    choices: [
      {
        label: 'Keep her company', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You sit beside her, and the talk comes easily under the open sky. She shares her blanket as the night grows colder, and by the time the camp stirs, the hunger inside you has quieted.', soul_delta: 5 },
        on_failure: { text: 'You talk a little too much, and she grows quiet. When her relief arrives, she thanks you and heads to bed.' },
      },
      { label: 'Sell her a Stamina Potion', outcome: { text: 'She looks relieved as you hand it over. She pays without haggling and drinks half of it on the spot.', gold_delta: 10 } },
      { label: 'Leave her to the quiet', outcome: { text: 'You nod and walk back into the dark, leaving her alone with the stars.' } },
    ],
  },
  {
    id: 're_travel1_couriers_ankle', title: 'The Courier’s Ankle',
    text: 'A young courier sits on a milestone beside the road, one boot off and her ankle swollen. A sealed satchel rests in her lap, and she keeps glancing at the sinking sun. She is already late.',
    choices: [
      { label: 'Sell her a Recovery Potion', outcome: { text: 'She drinks it and tests her ankle with a wince, then a grin. She pays and jogs off down the road.', gold_delta: 8 } },
      {
        label: 'Bind the ankle and offer a Standard Potion', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'Your hands work quickly, and she is back on her feet within minutes. Grateful for the speed, she pays extra.', gold_delta: 30 },
        on_failure: { text: 'The wrap slips, and she winces. She takes a Basic potion and finishes the job herself.', gold_delta: 8 },
      },
      { label: 'Wish her luck', outcome: { text: 'She waves you off, jaw tight, and you continue down the road.' } },
    ],
  },
  {
    id: 're_travel1_fortune_tellers_wagon', title: 'The Fortune Teller’s Wagon',
    text: 'A painted wagon sits at the side of the road, strings of beads clicking in the breeze. A woman in layered scarves leans on the step and studies you for a long moment. "You’re carrying more than that pack," she says. "Come, let me see."',
    choices: [
      {
        label: 'Let her read your palm', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She goes quiet, then smiles and tells you something uncomfortably close to the truth. Pleased with your nerve, she presses a few coins into your hand.', gold_delta: 10 },
        on_failure: { text: 'She reads you for a long while, finds nothing, and charges you anyway.', gold_delta: -8 },
      },
      {
        label: 'Trade a scroll for a charm', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You notice real silver beneath the paint and haggle a fair swap. You sell the charm later for a good price.', gold_delta: 30 },
        on_failure: { text: 'The charm turns out to be painted lead. She shrugs, her scarves rustling.', gold_delta: -10 },
      },
      { label: 'Walk on', outcome: { text: '"Pity," she calls after you, and the beads keep clicking until the wagon is out of sight.' } },
    ],
  },
]);