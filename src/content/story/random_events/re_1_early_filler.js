// src/content/story/random_events/re_1_early_filler.js
// EARLY fillers (repeatable): written for early-game difficulty (about the first 30% of the run), so gold comes from real
// item prices (Basic items, small amounts) and costs are raw numbers. They stay eligible into the mid phase: phase ['early', 'mid'].
// EXP uses reward tiers (they scale with progression, see REWARD_SCALE).
// Soul on a REPEATABLE event is a raw number (5 = small, 10 = medium), never a tier, so a farmable Soul source can't grow late.
// Fixed prices are `cost` (paid up front, choice disabled if unaffordable). A haggle's discounted price is the cost and is
// refunded with gold_delta on failure, so a player with no gold can't get the Soul for free.
import { defineEvents } from '../define';

export const EARLY_FILLER_EVENTS = defineEvents({ phase: ['early', 'mid'], category: 'filler' }, [
  {
    id: 're_global_wandering_peddler', title: 'The Wandering Peddler',
    text: 'A woman leads a mule along the road, its back loaded with clinking jars, bundled herbs, and odd trinkets. She spots your pack and grins, offering to swap a few wares before you both go your separate ways.',
    choices: [
      { label: 'Make a Fair Swap', outcome: { text: 'You trade a Basic Healing Potion for goods of equal value. She winks, waves goodbye, and continues down the road.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Hunt for a Bargain', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You dig through her cart and spot a Standard Mana Potion she has priced as a Basic one. She laughs at your sharp eye and lets you have it for a bargain.', gold_delta: 30, exp: 'medium' },
        on_failure: { text: 'You pick a shiny trinket that turns out to be worth less than it looked. She smiles sweetly as you hand over your coins.', gold_delta: -10 },
      },
    ],
  },
  {
    id: 're_global_roadside_herbalist', title: 'The Roadside Herbalist',
    text: 'A young woman kneels beside the road, a basket at her side, snipping herbs from the ditch. She looks up as you approach, eyeing your pack. She offers to trade fresh herbs and roots for one of your Recovery Potions.',
    choices: [
      { label: 'Trade Evenly', outcome: { text: 'You swap a Basic Recovery Potion for a bundle of herbs. She thanks you and returns to her picking.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Ask About Rare Herbs', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You recognize a rare root in her basket and trade a Basic Recovery Potion for it. She smiles, impressed that you know your ingredients, and sells you the root well under its worth.', gold_delta: 28, exp: 'medium' },
        on_failure: { text: 'You mistake a common weed for something valuable. She tries not to laugh as you hand over your potion.', gold_delta: -8 },
      },
    ],
  },
  {
    id: 're_global_lost_adventurer', title: 'The Lost Adventurer',
    text: 'A young female adventurer stands at a fork in the road, turning a crumpled map in her hands. She was separated from her party during a hunt and has no idea which way they went. When she sees you, she asks if you have anything that could help her find them.',
    choices: [
      { label: 'Sell a Basic Tracking Scroll', outcome: { text: 'You sell her a Basic Tracking Scroll. She reads it, brightens, and hurries down the left fork.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Help Her Read the Trail', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You point out fresh bootprints and a snapped branch, and the trail becomes clear. Grateful, she buys a Standard Tracking Scroll in case she gets lost again.', gold_delta: 28, exp: 'medium' },
        on_failure: { text: 'You lead her the wrong way for a while before you both realize it. Embarrassed, she buys a Basic Tracking Scroll and goes on alone.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_global_shaken_drover', title: 'The Shaken Drover',
    text: 'A drover herding a small flock of sheep keeps glancing at the treeline. He tells you he found wolf tracks near the road this morning, much too fresh for comfort, and asks if you have anything to keep the flock safe on the way to market.',
    choices: [
      { label: 'Sell a Basic Scent-Masking Potion', outcome: { text: 'You sell him a Basic Scent-Masking Potion. He sprinkles it over the flock and hurries them along.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Pitch a Safety Bundle', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You explain that a Beast-Ward Scroll covers what the potion cannot. Convinced, he buys two Basic Scent-Masking Potions and a Basic Beast-Ward Scroll.', gold_delta: 25, exp: 'small' },
        on_failure: { text: 'He says he can’t afford a bundle and buys only a Basic Scent-Masking Potion.', gold_delta: 8 },
      },
    ],
  },
  {
    id: 're_global_pilgrim_of_astrae', title: 'The Pilgrim of Astrae',
    text: 'A pilgrim in a plain grey robe rests on a roadside stone, rubbing his blistered feet. He is walking to a shrine of Astrae, the Goddess of Order, and still has a long way to go. He asks if you have anything to ease the pain.',
    choices: [
      { label: 'Sell a Basic Recovery Potion', outcome: { text: 'You hand him a Basic Recovery Potion. He drinks it, sighs with relief, and blesses your road in the name of Astrae.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Upsell a Standard Recovery Potion', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You explain that a Standard Recovery Potion will carry him to the shrine without another rest. He nods and pays the higher price.', gold_delta: 25, exp: 'small' },
        on_failure: { text: 'He says a pilgrim should not spend too much, and buys the Basic Recovery Potion.', gold_delta: 8 },
      },
    ],
  },
  {
    id: 're_global_stalled_cart', title: 'The Stalled Cart',
    text: 'A merchant’s cart sits crooked on the road, one wheel off its axle and sacks of grain spilled across the dirt. The merchant is red-faced and worn out from trying to lift it alone. He asks if you can help or if you have something to keep him going.',
    choices: [
      { label: 'Sell a Basic Stamina Potion', outcome: { text: 'You sell him a Basic Stamina Potion. He drains it and sets back to work on the wheel.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Help Lift the Cart', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You heave the cart up while he slides the wheel back on. Grateful, he pays you for your trouble.', gold_delta: 15, exp: 'medium' },
        on_failure: { text: 'The cart is heavier than it looks, and you strain your back before giving up. He thanks you anyway and calls for a passing carter.' },
      },
    ],
  },
  {
    // Needs the one-time Roadside Companion (re_1_early_one_time.js) to have been met.
    id: 're_global_companion_returns', title: 'The Roadside Companion Returns',
    gate: { flags: [{ flag: 'filler_companion_met' }] },
    exclude: { flags: [{ flag: 'filler_companion_suspicious' }] }, // nothing sets this flag yet
    text: 'The woman in the faded traveling cloak is leaning against the same tree, as if she never left. She spots you and her smile turns warm and knowing. "Well, well. We meet again," she says. "Same arrangement as before, or are you only here to talk?"',
    choices: [
      { label: 'Pay the usual fee', cost: { gold: 25 }, outcome: { text: 'You hand over the coins. She laughs softly, takes your hand, and leads you back into the shade. When you return to the road, the light has shifted and your essence feels fuller.', soul_delta: 5 } },
      {
        label: 'Flirt for a discount', cost: { gold: 15 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She rolls her eyes, but she is smiling. "For a regular, fine." She names a lower price and leads you into the trees. You come back lighter in coin and fuller in essence.', soul_delta: 5 },
        on_failure: { text: 'She taps your chest and shakes her head. "Nice try. Come back when you mean it." She returns to her tree, no offense taken.', gold_delta: 15 },
      },
      { label: 'Just say hello', outcome: { text: 'You tip your head and say you’ll see her around. She grins and waves you off.' } },
    ],
  },
  {
    id: 're_global_wandering_dancer', title: 'The Wandering Dancer',
    text: 'A traveling dancer in a bright, patched skirt rests beside her painted cart, ankles bandaged and bells jingling at her wrist. She smiles when she sees you and says she is heading to the next village for the festival, but her feet are not cooperating.',
    choices: [
      { label: 'Sell a Basic Healing Potion', outcome: { text: 'You hand her a Basic Healing Potion. She drinks it, spins once to test her ankles, and pays with a laugh.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Charm her into a private dance', cost: { gold: 10 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She raises an eyebrow, then draws the cart curtain behind you. A while later you step out with your pack lighter, since she kept a potion as thanks, and your essence fuller.', soul_delta: 5 },
        on_failure: { text: 'She laughs and says her dances are for the festival crowds. She pats your cheek and sends you off.', gold_delta: 10 },
      },
      { label: 'Wish her luck', outcome: { text: 'You wish her a good festival. She blows you a kiss and goes back to tying her bandages.' } },
    ],
  },
  {
    id: 're_global_mercenary_after_hunt', title: 'The Mercenary After the Hunt',
    text: 'A scarred female mercenary sits on a fallen log, wiping monster blood from her blade. She is still riding the high of a hunt and in the mood for company. She looks you up and down and asks if you can keep up with her.',
    choices: [
      {
        label: 'Match her in a friendly spar', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You hold your own, and she laughs, breathless. The sparring turns into something warmer behind the treeline. You walk away bruised, grinning, and full of essence.', soul_delta: 5, exp: 'small' },
        on_failure: { text: 'She pins you in two moves and helps you up, laughing. No harm done, but she’s lost interest.' },
      },
      { label: 'Sell a Basic Healing Potion', outcome: { text: 'You offer her a Basic Healing Potion for her cuts. She tosses you a coin and a nod.', gold_delta: 10, exp: 'small' } },
      { label: 'Compliment her and move on', outcome: { text: 'You praise her work with the blade. She grins and waves you off.' } },
    ],
  },
  {
    id: 're_global_silk_tent', title: 'The Silk Tent',
    text: 'A silk tent stands off the road beside a caravan stop. A well-dressed woman at the entrance says her house offers refined company for those with deeper pockets, and that the evening is worth every coin.',
    choices: [
      { label: 'Pay for a full evening', cost: { gold: 70 }, outcome: { text: 'You hand over a heavy purse and step inside. The lanterns dim, and the hours pass slowly. When you leave at dawn, your essence feels much fuller.', soul_delta: 10 } },
      {
        label: 'Negotiate the price', cost: { gold: 45 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She admires your nerve and names a better price. The evening is just as long.', soul_delta: 10 },
        on_failure: { text: 'She smiles politely and says the house does not haggle. The offer is closed.', gold_delta: 45 },
      },
      { label: 'Walk past', outcome: { text: 'You tip your head and keep walking.' } },
    ],
  },
]);