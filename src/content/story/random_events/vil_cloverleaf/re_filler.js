// src/content/story/random_events/vil_cloverleaf/re_filler.js
// Page range: the Cloverleaf window in story/world.js LOCATIONS (no `zone` or `phase` needed here).
// Cloverleaf repeatable fillers, grouped by place: Marketplace, Tavern & Inn, Adventurer Guild, Lumberyard.
// Gated on vil_cloverleaf_enter by `location`. Where the script gave a tier with no number, small = 10 g, medium = 30 g.
// Fixed prices are `cost`; a haggle's discounted price is the cost and a failure refunds it with gold_delta.
import { defineEvents } from '../../define';

export const CLOVERLEAF_FILLER = defineEvents({ location: 'cloverleaf', category: 'filler' }, [
  // ═══ MARKETPLACE / VILLAGE SQUARE ═══
  {
    id: 're_cloverleaf_haggling_merchant', title: 'The Haggling Traveling Merchant',
    text: 'A traveling merchant approaches you, interested in buying a bulk supply of Basic Light Scrolls. However, he insists on a wholesale discount.',
    choices: [
      { label: 'Accept His Offer', outcome: { text: 'You agree to his price and sell him eight Basic Light Scrolls at a discount.', gold_delta: 43, exp: 'small' } },
      {
        label: 'Negotiate a Better Price', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince him the scrolls are worth full price and then some. He pays up for all eight.', gold_delta: 72, exp: 'small' },
        on_failure: { text: 'He scoffs at your price and goes looking for cheaper supplies elsewhere.' },
      },
    ],
  },
  {
    id: 're_cloverleaf_livestock_protection', title: 'Livestock Protection',
    text: 'A local farmer approaches you, worried about monsters prowling near his farm. He asks if you have anything to keep his livestock safe.',
    choices: [
      { label: 'Sell a Basic Beast-Ward Scroll', outcome: { text: 'You sell him a Basic Beast-Ward Scroll. Relieved, he thanks you and returns to his farm.', gold_delta: 12, exp: 'small' } },
      {
        label: 'Recommend a Scent-Masking Potion', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You explain how masking the livestock’s scent keeps monsters from finding them. Convinced, he buys two Basic Beast-Ward Scrolls and two Basic Scent-Masking Potions.', gold_delta: 36, exp: 'medium' },
        on_failure: { text: 'Your explanation only confuses him. He buys a single Basic Beast-Ward Scroll and decides his pitchfork will do the rest.', gold_delta: 12 },
      },
    ],
  },
  {
    id: 're_cloverleaf_venomous_scratch', title: 'Venomous Scratch',
    text: 'A hunter approaches you, clutching a swollen and discolored arm. He explains that he was bitten by a Venomfang Spider and urgently asks if you have an Antidote.',
    choices: [
      { label: 'Sell a Basic Antidote', outcome: { text: 'You hand him a Basic Antidote. He drinks it immediately before paying you.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Offer to Treat the Wound', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You quickly clean the wound and apply a Standard Antidote, strong enough for a Venomfang bite. Impressed by your skill, the hunter pays well and adds a tip.', gold_delta: 35, exp: 'small' },
        on_failure: { text: 'You mishandle the treatment and spill some of the Standard Antidote. The hunter reluctantly pays you for a Basic Antidote instead.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_cloverleaf_worried_mother', title: 'A Worried Mother',
    text: 'A woman hurries through the market stalls, glancing at each vendor until she spots your pack. Her child has come down with a fever, and she asks if you have anything affordable to bring it down.',
    choices: [
      { label: 'Sell a Basic Recovery Potion', outcome: { text: 'You hand her a Basic Recovery Potion. She pays quickly, thanks you, and hurries home.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Ask About the Symptoms', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You ask a few questions and recommend a Standard Recovery Potion suited to her child’s condition. Relieved, she pays well and buys a Basic spare for later.', gold_delta: 30, exp: 'medium' },
        on_failure: { text: 'Your questions only worry her more. She buys a Basic Recovery Potion and hurries off.', gold_delta: 8 },
      },
    ],
  },
  {
    id: 're_cloverleaf_traveling_peddler', title: 'The Traveling Peddler',
    text: 'A fellow peddler sets up a small stall beside the market square, his cart crammed with odd goods from the road. He eyes your pack with a knowing grin and offers to swap a few wares, each of you hoping to come out ahead.',
    choices: [
      { label: 'Make a Fair Swap', outcome: { text: 'You trade a few items at an even rate. Both of you walk away satisfied.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Spot the Best Deal', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You pick out the most valuable item in his cart and trade for it at a bargain. He laughs and tips his hat.', gold_delta: 30, exp: 'medium' },
        on_failure: { text: 'You trade for a flashy item that turns out to be worth less than it looked. You lose a little coin.', gold_delta: -10 },
      },
    ],
  },

  // ═══ TAVERN & INN ═══
  {
    id: 're_cloverleaf_drunkards_challenge', title: 'The Drunkard’s Challenge',
    text: 'A village drunkard loudly boasts about his drinking tolerance, challenging anyone in the tavern to a drinking contest. He promises a handful of gold to anyone who can outdrink him.',
    choices: [
      {
        label: 'Accept the Challenge', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You manage to outdrink the drunkard. Surprised by your tolerance, he reluctantly hands over the promised gold.', gold_delta: 30, exp: 'medium' },
        on_failure: { text: 'You struggle to keep up and eventually surrender. The drunkard bursts into laughter, keeping his gold.' },
      },
      { label: 'Ignore the Challenge', outcome: { text: 'You pay no attention to his boasting and continue with your business.' } },
    ],
  },
  {
    id: 're_cloverleaf_arm_wrestling', title: 'The Arm Wrestling Challenge',
    text: 'A burly adventurer challenges anyone in the tavern to an arm-wrestling match, offering gold to anyone willing to test their strength.',
    choices: [
      {
        label: 'Accept the Challenge', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You overpower the adventurer and win the match. He reluctantly hands over the promised gold.', gold_delta: 30, exp: 'medium' },
        on_failure: { text: 'The adventurer forces your arm onto the table and claims his victory.', gold_delta: -10 },
      },
      { label: 'Ignore the Challenge', outcome: { text: 'You ignore the challenge and continue with your business.' } },
    ],
  },
  {
    id: 're_cloverleaf_game_of_dice', title: 'A Game of Dice',
    text: 'A group of adventurers invites you to join their dice game. Each player wagers gold, with the winner taking the pot.',
    choices: [
      {
        label: 'Join the Game', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You roll a winning combination and claim the pot.', gold_delta: 30, exp: 'small' },
        on_failure: { text: 'You lose the round and surrender your wager.', gold_delta: -10 },
      },
      { label: 'Decline the Invitation', outcome: { text: 'You politely decline and leave them to their game.' } },
    ],
  },
  {
    id: 're_cloverleaf_tavern_regular', title: 'The Tavern Regular',
    text: 'A village woman slips into the tavern after a long day, rubbing her tired shoulders. She mentions she’s been on her feet since dawn and asks if you have anything to help her unwind and recover.',
    choices: [
      { label: 'Sell a Basic Recovery Potion', outcome: { text: 'You hand her a Basic Recovery Potion. She pays, thanks you, and takes a seat near the hearth.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Recommend a Standard Recovery Potion', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You explain that the Standard Recovery Potion will ease her aches and help her sleep through the night. She smiles, pays the higher price, and promises to recommend you to her friends.', gold_delta: 25, exp: 'small' },
        on_failure: { text: 'She says she’d rather save her coins for a warm meal, but takes a Basic Recovery Potion anyway.', gold_delta: 8 },
      },
    ],
  },
  {
    id: 're_cloverleaf_pennias_order', title: 'Pennia’s Order',
    text: 'Pennia waves you over from behind the counter, wiping a mug as she talks. Business has been loud lately, and she’s running low on Recovery Potions for her rowdier customers, the ones who need to be on their feet by morning. She asks if you can restock her shelf.',
    choices: [
      { label: 'Sell a Small Batch', outcome: { text: 'You hand over three Basic Recovery Potions. Pennia pays, tucks them under the counter, and slips you a bit of gossip.', gold_delta: 24, exp: 'small' } },
      {
        label: 'Offer a Bulk Deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You pitch a discount on a larger order. Pennia grins, drives a hard bargain, and still takes eight Basic Recovery Potions.', gold_delta: 58, exp: 'small' },
        on_failure: { text: 'She decides her current stock will last a little longer and sends you off with a laugh.' },
      },
    ],
  },
  {
    // Needs the one-time The Farmer's Wife (re_one_time.js) to have been met; ends when you tell her to stop.
      // Soul on a repeatable event is a raw number (5), so it does not scale with progression.
    id: 're_cloverleaf_farmers_wife_midnight', title: 'The Farmer’s Wife: Midnight Visit',
    gate: { flags: [{ flag: 'vil_farmerwife_met' }] },
    exclude: { flags: [{ flag: 'vil_farmerwife_ended' }] },
    text: 'A faint lantern glows in the barn behind the farmhouse. The farmer’s wife waits at the door, her shawl pulled tight. Behind her, through the open window, you can hear her husband’s heavy snoring. "He’s home, but he’s dead to the world," she whispers. "Quiet, now."',
    choices: [
      {
        label: 'Slip into the barn quietly', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You move soft and slow, and the snoring never changes. The night passes in hushed warmth, and you leave before the roosters stir, fuller in essence.', soul_delta: 5 },
        on_failure: { text: 'A floorboard creaks and the snoring stops. You slip into the dark and she snuffs the lantern. Nothing happens, but it was close.' },
      },
      { label: 'Give her a Basic Recovery Potion for her husband', cost: { gold: 8 }, outcome: { text: 'You tell her it will help his aching back sleep deeper. She nods, slips it into his evening drink, and returns with a small smile. The night is unhurried, and you leave with fuller essence.', soul_delta: 5 } },
      { label: 'Tell her it’s best to stop', outcome: { text: 'You say this needs to end, and she nods, sad but relieved. She closes the door softly.', unlocks: { flags: [{ flag: 'vil_farmerwife_ended' }] } } },
    ],
  },

  // ═══ ADVENTURER GUILD ═══
  {
    id: 're_cloverleaf_rookies_first_hunt', title: 'A Rookie’s First Hunt',
    text: 'A party of novice adventurers approaches you, asking if you have any Healing Potions for their first hunt in the nearby forest.',
    choices: [
      { label: 'Sell Basic Healing Potions', outcome: { text: 'You sell them two Basic Healing Potions at the usual price.', gold_delta: 20, exp: 'small' } },
      {
        label: 'Haggle for a Better Price', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince them the potions are worth a little extra, and they pool their coins to pay it.', gold_delta: 30, exp: 'small' },
        on_failure: { text: 'They refuse your price and decide not to buy anything.' },
      },
    ],
  },
  {
    id: 're_cloverleaf_lone_adventurer', title: 'A Lone Adventurer',
    text: 'A lone adventurer approaches you, asking if you have any Healing Potions before heading into the nearby forest.',
    choices: [
      { label: 'Sell a Basic Healing Potion', outcome: { text: 'You sell him a Basic Healing Potion. He thanks you and prepares for his journey.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Recommend a Mana Potion', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince him that a Standard Mana Potion alongside his Healing Potion is worth the extra cost. He buys both.', gold_delta: 45, exp: 'small' },
        on_failure: { text: 'He declines the extra purchase, saying he needs to save his coins. He buys only the Basic Healing Potion.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_cloverleaf_tracking_supplies', title: 'Tracking Supplies',
    text: 'A party of novice adventurers studies a fresh quest slip near the guild board. The job sends them into the forest to track down a missing animal. They ask if you have anything to help them follow its trail.',
    choices: [
      { label: 'Sell a Basic Tracking Scroll', outcome: { text: 'You sell them a Basic Tracking Scroll. They pay and head for the forest.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Explain How to Use It', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You show them how to read the scroll’s trail. Impressed, they upgrade to a Standard Tracking Scroll and buy a Basic spare for the next quest.', gold_delta: 34, exp: 'medium' },
        on_failure: { text: 'Your explanation confuses them. They buy a single Basic Tracking Scroll and figure the rest out in the forest.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_cloverleaf_back_from_forest', title: 'Back From the Forest',
    text: 'A tired party of adventurers drags themselves through the guild doors, muddy and bruised from a day in the forest. They drop onto a bench and ask if you have anything to patch themselves up before the next hunt.',
    choices: [
      { label: 'Sell Basic Recovery Potions', outcome: { text: 'You hand out three Basic Recovery Potions. They pay, drink up, and sigh with relief.', gold_delta: 24, exp: 'small' } },
      {
        label: 'Offer a Healing Bundle', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You pitch a bundle of two Basic Healing Potions and two Basic Antidotes for the next trip. They agree, pooling their coins.', gold_delta: 36, exp: 'small' },
        on_failure: { text: 'They decide to rest it off and keep their coins.' },
      },
    ],
  },
  {
    id: 're_cloverleaf_guild_restock', title: 'The Guild Restock',
    text: 'The guild receptionist waves you over from behind the front desk, frowning at a nearly empty potion shelf. With the next merchant caravan still months away and rookies emptying her stock every day, she asks if you can spare some potions.',
    choices: [
      { label: 'Sell a Small Restock', outcome: { text: 'You hand over two Basic Healing Potions. She pays, stacks them neatly on the shelf, and thanks you.', gold_delta: 20, exp: 'small' } },
      {
        label: 'Offer a Bulk Deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You pitch a discount on a larger order. She checks her ledger, agrees, and buys three Basic Healing Potions and two Basic Mana Potions.', gold_delta: 54, exp: 'small' },
        on_failure: { text: 'She says the guild budget can’t stretch that far and buys only two Basic Healing Potions.', gold_delta: 20 },
      },
    ],
  },

  // ═══ LUMBERYARD ═══
  {
    id: 're_cloverleaf_injured_woodcutter', title: 'An Injured Woodcutter',
    text: 'An injured woodcutter approaches you, bleeding from a deep gash after being attacked by a forest beast. He asks if you have a Healing Potion.',
    choices: [
      { label: 'Sell a Standard Healing Potion', outcome: { text: 'A wound this deep needs more than a Basic potion. You sell him a Standard Healing Potion.', gold_delta: 30, exp: 'small' } },
      {
        label: 'Haggle for a Better Price', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince him the potion is worth a little extra, and he pays it without complaint.', gold_delta: 45, exp: 'small' },
        on_failure: { text: 'He refuses your price and decides to stumble to the village healer instead.' },
      },
    ],
  },
  {
    id: 're_cloverleaf_woodcutters_sap_stain', title: 'The Woodcutter’s Sap Stain',
    text: 'A burly woodcutter approaches you, wiping pine sap from his hands. He asks if you carry anything to soothe sore muscles after a long shift in the woods.',
    choices: [
      { label: 'Sell a Basic Recovery Potion', outcome: { text: 'You offer him an affordable Basic Recovery Potion. He pays for the bottle and goes on his way.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Upsell a Standard Recovery Potion', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince him a Standard Recovery Potion will leave him fresh for tomorrow’s shift. He gladly pays for the bottle.', gold_delta: 25, exp: 'small' },
        on_failure: { text: 'He laughs off the higher price, but still buys the Basic Recovery Potion.', gold_delta: 8 },
      },
    ],
  },
  {
    id: 're_cloverleaf_helping_hand', title: 'A Helping Hand',
    text: 'An elderly woman struggles to carry a pile of firewood near the lumberyard. Noticing you nearby, she asks if you could help bring it to her home.',
    choices: [
      {
        label: 'Help Carry the Firewood', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You carry the firewood to her home with little trouble. Grateful for your help, she rewards you.', gold_delta: 10, exp: 'small' },
        on_failure: { text: 'The pile proves heavier than expected. After struggling with it for a while, you give up. The woman thanks you for trying.' },
      },
      { label: 'Politely Decline', outcome: { text: 'You politely decline and continue with your business.' } },
    ],
  },
  {
    id: 're_cloverleaf_overworked_carter', title: 'The Overworked Carter',
    text: 'A carter slumps beside his cart, piled high with fresh-cut logs. He has been hauling since dawn, and his arms are shaking. He asks if you have anything to keep him on his feet for the rest of the day.',
    choices: [
      { label: 'Sell a Basic Stamina Potion', outcome: { text: 'You hand him a Basic Stamina Potion. He downs it, pays, and gets back to work.', gold_delta: 10, exp: 'small' } },
      {
        label: 'Upsell a Standard Stamina Potion', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince him a Standard Stamina Potion will carry him through tomorrow too. He pays the higher price without complaint.', gold_delta: 30, exp: 'small' },
        on_failure: { text: 'He grumbles about the price and takes the Basic Stamina Potion instead.', gold_delta: 10 },
      },
    ],
  },
  {
    id: 're_cloverleaf_hunters_supplies', title: 'The Hunter’s Supplies',
    text: 'A forest hunter stops by the lumberyard, adjusting his pack before heading back into the trees. He asks if you have any Scent-Masking Potions to keep him hidden from nearby beasts.',
    choices: [
      { label: 'Sell a Basic Scent-Masking Potion', outcome: { text: 'You sell him a Basic Scent-Masking Potion. He tucks it into his pack and heads for the treeline.', gold_delta: 8, exp: 'small' } },
      {
        label: 'Recommend a Bundle', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You explain how a Basic Beast-Ward Scroll covers what the potion can’t. Convinced, he upgrades to a Standard Scent-Masking Potion and buys the scroll too.', gold_delta: 31, exp: 'medium' },
        on_failure: { text: 'Your explanation loses him halfway through. He buys only the Basic Scent-Masking Potion and leaves.', gold_delta: 8 },
      },
    ],
  },
]);