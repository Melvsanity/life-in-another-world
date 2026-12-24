// ── Global filler events ──
import { defineEvents } from '../define';

export const GLOBAL_FILLER_EVENTS = defineEvents({ category: 'filler' }, [
  // ── Gold focus ──
  {
    id: 're_global_wandering_peddler', title: 'The Wandering Peddler',
    text: 'A traveling peddler makes their way along the road, carrying an assortment of jars, bundled herbs, and odd trinkets. Noticing your interest, they offer to show you some of their wares before continuing their journey.',
    choices: [
      { label: 'Help Sort Their Wares', outcome: { text: 'You help sort through the merchandise and point out a few items that might interest other travelers. The peddler appreciates your help and rewards you with a few coins before continuing down the road.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Hunt for a Bargain', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You examine the merchandise and spot a mislabelled bundle among the wares. The peddler laughs at your sharp eye and rewards you for pointing out the mistake.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'You pick a shiny trinket that turns out to be worth less than it looked. The peddler smiles as you realize your mistake.', gold_delta: '-small' },
      },
      { label: 'Wish Them Luck', outcome: { text: 'You politely decline the offer and continue along the road. The peddler waves goodbye before returning to their journey.' } },
    ],
  },
  {
    id: 're_global_roadside_herbalist', title: 'The Roadside Herbalist',
    text: 'A young woman kneels beside the road snipping herbs from the ditch. She looks up as you approach, eyeing your pack. She offers to show you some of the herbs and roots she has gathered.',
    choices: [
      { label: 'Help Sort Her Herbs', outcome: { text: 'You inspect her collection and help her sort the useful herbs from the common weeds. She appreciates your assistance and shares a few coins for your trouble.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Ask About Rare Herbs', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You recognize a rare root in her basket and explain its unusual properties. She smiles, impressed by your knowledge, and rewards you with a handful of coins.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'You mistake a common weed for something valuable. She tries not to laugh as she explains your mistake.', gold_delta: '-small' },
      },
      { label: 'Leave Her Be', outcome: { text: 'You politely decline her offer and continue along the road. She nods before returning to her herb picking.' } },
    ],
  },
  {
    id: 're_global_adventurers_camp', title: 'The Adventurers’ Camp',
    text: 'As you walk along the road, you spot smoke rising from a campfire nearby. Drawn by the sight, you approach and find a group of adventurers taking a break from their journey. Some are preparing food while others tend to their equipment. Noticing you, they glance at the items you carry with interest.',
    choices: [
      { label: 'Share Some Supplies', outcome: { text: 'You offer to share some of your spare supplies. The adventurers appreciate your generosity and offer you a few coins in return.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Strike a Deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You discuss a possible trade with the adventurers and manage to negotiate a favorable deal. Pleased with the exchange, they reward you with a few extra coins.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'The adventurers aren’t interested in your offer. After a brief exchange, you decide not to push the matter.' },
      },
      { label: 'Continue on Your Way', outcome: { text: 'You pay the adventurers little mind and continue along the road. They return to their activities around the campfire.' } },
    ],
  },
  {
    id: 're_global_mercenaries_camp', title: 'The Mercenaries’ Camp',
    text: 'You come across a group of mercenaries setting up camp a short distance from the road. Some are pitching tents while others unload supplies and arrange their weapons. As you pass by, a few of them notice you and glance at the items you carry.',
    choices: [
      { label: 'Offer Your Items', outcome: { text: 'You show the mercenaries some of your supplies. Interested in a few useful items, they agree to buy them at a fair price.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Offer a Bundle', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You gather several of your supplies and offer them as a bundle. The mercenaries find the deal worthwhile and pay you a generous amount for the lot.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'You offer the bundle, but the mercenaries only want a few pieces and haggle the price down to almost nothing. You decide it isn’t worth the trouble.' },
      },
      { label: 'Keep Moving', outcome: { text: 'You decide not to sell anything and continue along the road, leaving the mercenaries to their preparations.' } },
    ],
  },
  {
    id: 're_global_traveling_merchant', title: 'The Traveling Merchant',
    text: 'Further along the road, you spot a merchant traveling with a loaded cart. Various goods are packed into wooden crates and tied down with ropes, while a few smaller trinkets hang from the sides. The merchant has stopped beside the road to adjust some of the goods, checking that everything is secure before continuing the journey. As you approach, the merchant notices the items you carry and gives them an interested look, presenting an opportunity to show off your wares.',
    choices: [
      {
        label: 'Offer Your Items', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You present your goods with a convincing sales pitch. Impressed by your confidence and the way you present your items, the merchant agrees to buy them for a generous price.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: `The merchant listens to your pitch before breaking into laughter.
“You have quite a talent for making ordinary goods sound extraordinary! Ever considered selling stories instead?”
The merchant chuckles and returns to arranging the cart.` },
      },
      { label: 'Keep Moving', outcome: { text: 'You decide not to bother the merchant and continue along the road. The merchant returns to arranging the goods before setting off again.' } },
    ],
  },
  {
    id: 're_global_merchant_caravan', title: 'The Merchant Caravan',
    text: 'You come across a merchant caravan stopped along the roadside. Several wagons have been arranged in a loose circle, with crates and bundles of merchandise stacked nearby. Merchants and caravan hands move between the wagons, unloading supplies, preparing food, and tending to the animals. You notice an opportunity to approach the merchants and offer some of the items you carry.',
    choices: [
      {
        label: 'Offer Your Items', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You present your goods to the merchants. After looking over your items and discussing a price, they agree to buy them for a generous amount.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: `The merchants listen to your pitch before politely declining. One of them chuckles.
“We’ve got enough goods to fill three wagons already! Try us again when we’ve sold some of this lot.”` },
      },
      {
        label: 'Ask What They Need', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You watch the caravan hands at work and notice which supplies are running low. You offer exactly what they need, and the head merchant happily pays for it.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'You guess at what they might need, but the merchants already have plenty of it. They thank you for asking and return to their work.' },
      },
      { label: 'Keep Moving', outcome: { text: 'You decide not to disturb the busy caravan and continue along the road, leaving the merchants to their work.' } },
    ],
  },
  {
    id: 're_global_passing_trader', title: 'The Passing Trader',
    text: `A lone trader has stopped beneath the shade of a large tree, several bags of merchandise resting beside them. They appear to be taking a short break from their travels while checking the condition of their goods.
Noticing you nearby, the trader glances at the items you carry and shows some interest in your supplies. After a brief greeting, they ask if you have anything worth purchasing.`,
    choices: [
      { label: 'Offer Your Goods', outcome: { text: 'You show the trader some of your supplies. After a brief inspection, they find a few things worth purchasing and hand over a fair payment before packing their belongings.', gold_delta: 'small', exp: 'small' } },
      {
        label: 'Negotiate a Better Deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You carefully negotiate the value of your goods, convincing the trader that your supplies are worth more than their initial offer. Impressed by your bargaining, they agree to a more generous payment.', gold_delta: 'medium', exp: 'medium' },
        on_failure: { text: 'The trader remains unconvinced by your arguments and decides to stick with their original offer. Rather than risk an unfavorable deal, you decide to keep your goods.' },
      },
      { label: 'Ask About Their Trade', outcome: { text: 'You exchange a few words with the trader about their travels and the goods they carry. After a brief conversation, you part ways and continue your journey.' } },
    ],
  },
  {
    id: 're_global_plea_for_help', title: 'A Plea for Help',
    text: `Beside a tree near the road, you notice a woman lying on the ground. She clutches her side, groaning in pain as she weakly raises one hand toward passing travelers.
“Help... please... someone...”
She looks badly injured, struggling to move as she desperately calls for assistance.`,
    choices: [
      { label: 'Ignore Her', outcome: { text: `You decide to keep your distance and continue along the road.
The injured woman keeps shouting for help, but you pay her no mind and continue your journey.` } },
      {
        label: 'Help Her', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: `You approach the injured woman to see if she needs assistance.
“Thank goodness... I thought nobody would stop...”
She explains that she had been gathering herbs in the nearby woods when a goblin suddenly attacked her. She managed to escape, but not before suffering several injuries.
You use a restorative to treat her wounds and help her back onto her feet. Afterward, you carry her until you meet another adventurer heading in her direction.
The adventurer thanks you for looking after her and offers you a few coins for your kindness.
“Thank you... I honestly thought I wouldn’t make it back home.”`, gold_delta: 'small', exp: 'small' },
        on_failure: { text: `You approach the injured woman and try to tend her wounds, but you can’t tell how serious they are. Before you can decide what to do, another traveler arrives and takes over.
“I’ve got her. Thanks for stopping, though.”` },
      },
    ],
  },

  // ── Soul focus (raw numbers: 10 intimate, 5 bitter) ──
  {
    id: 're_global_abandoned_carriage', title: 'The Abandoned Carriage',
    text: `An overturned carriage rests beside the road, its wooden frame badly damaged and several crates scattered across the surrounding area. Deep claw marks cover parts of the carriage, while broken belongings and bloodstains suggest that its occupants were attacked by wild beasts.
Among the wreckage, you notice someone lying motionless beneath a torn piece of canvas. As you approach, their chest rises faintly, revealing that they’re still alive. However, their injuries are severe, and their fading breath makes it clear that they’re beyond saving.`,
    choices: [
      { label: 'Bury the Dead', outcome: { text: 'You gather what remains of the scattered belongings and carefully cover the bodies, giving the unfortunate travelers a final resting place before leaving the wreckage behind.' } },
      { label: 'Extract Their Soul Essence', outcome: { text: `You approach the dying traveler and begin extracting their remaining Soul Essence. Their faint breathing gradually stops as the last traces of their life disappear.
The extracted essence leaves an unpleasant taste within you. Unlike the sweetness of essence obtained through intimacy, this one carries a bitter quality that lingers unpleasantly.
“Blegh... that’s bitter. Why does this one taste so awful?”`, soul_delta: 5 } },
      {
        label: 'Search the Wreckage', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: `You carefully examine the scattered cargo, searching beneath broken crates and among the abandoned belongings. After some searching, you discover a small collection of valuables that the attackers apparently overlooked.
You gather what you can before leaving the wreckage behind.`, gold_delta: 'medium' },
        on_failure: { text: `You search through the scattered cargo, checking the broken containers and discarded belongings. Unfortunately, most of what remains has either been damaged or scattered beyond recovery.
Finding nothing worth taking, you leave the wreckage behind.` },
      },
    ],
  },
  {
    id: 're_global_plundered_caravan', title: 'The Plundered Caravan',
    text: `The wreckage of a merchant caravan is scattered across the middle of the road. Several wagons have been overturned, their wooden frames smashed apart, while broken crates and abandoned merchandise litter the surrounding area. Judging by the discarded weapons, scattered belongings, and bloodstains, the caravan appears to have been ambushed by bandits.
As you inspect the aftermath, you notice someone lying motionless beside one of the overturned wagons. Upon closer inspection, you realize they’re still breathing, though their injuries are severe, and their fading breath makes it clear that they’re beyond saving.`,
    choices: [
      { label: 'Bury the Dead', outcome: { text: 'You gather the bodies scattered around the wreckage and move them away from the road. Using the available materials, you carefully cover the unfortunate travelers, giving them a proper resting place before leaving the abandoned caravan behind.' } },
      { label: 'Extract Their Soul Essence', outcome: { text: `You approach the dying traveler and begin extracting their remaining Soul Essence. Their faint breathing gradually weakens until their body finally falls still.
As the essence settles into your body, you absorb it, only to find yourself recoiling slightly at its unpleasant flavor.
“Ugh... what’s with this awful taste? It’s like chewing on a rotten vegetable!”`, soul_delta: 5 } },
      {
        label: 'Search the Wreckage', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: `You carefully search through the wreckage, inspecting the overturned wagons and rummaging through the scattered belongings.
It seems the bandits were more interested in the valuable merchandise, overlooking a small pouch of coins hidden beneath some broken supplies. You quickly pocket the find before leaving the scene.`, gold_delta: 'medium' },
        on_failure: { text: `You rummage through the scattered belongings, checking the broken wagons and abandoned cargo.
Unfortunately, the bandits have already taken most of anything valuable. Whatever remains is either damaged beyond use or simply not worth carrying away.
With nothing useful left to find, you abandon the search.` },
      },
    ],
  },
  {
    id: 're_global_drunken_traveler', title: 'The Drunken Traveler',
    text: `A person lies sprawled across the middle of the road, completely motionless. An empty bottle of alcohol rests beside their hand, while another half-empty bottle lies among their scattered belongings. The strong smell of alcohol makes it obvious that they’ve had far too much to drink.
As you approach, you notice that they’re still breathing, though completely unconscious. Judging by the bottles and their current state, the traveler appears to have drunk themselves into a stupor, leaving them sprawled helplessly in the middle of the road.`,
    choices: [
      { label: 'Move Them Into the Shade', outcome: { text: `You carefully drag the drunken traveler away from the road and settle them beneath the shade of a nearby tree.
After a short while, they begin stirring and eventually regain consciousness. Still groggy, the traveler realizes what you’ve done and thanks you for taking the trouble to help. They reach into their belongings and offer you a few coins as a token of gratitude.`, gold_delta: 'small', exp: 'small' } },
      { label: 'Extract Their Soul Essence', outcome: { text: `Seeing an opportunity, you approach the unconscious traveler and begin forcibly extracting their Soul Essence.
The traveler stirs faintly during the process but remains unconscious. Once the extraction is complete, you absorb the essence into your body, only to find its taste surprisingly unpleasant.
“Blegh... that’s so sour! Did I just absorb the soul of a walking vinegar barrel?”`, soul_delta: 5 } },
      {
        label: 'Search Their Belongings', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: `You carefully rummage through the traveler’s belongings, searching for anything valuable. After checking a few pockets and a small pouch, you discover a decent handful of coins tucked away among their possessions.
You quietly collect the money before leaving the drunken traveler to their rest.`, gold_delta: 'medium' },
        on_failure: { text: `You search through the traveler’s belongings, checking their pockets and scattered possessions. Unfortunately, most of what you find consists of empty bottles, old scraps, and worthless trinkets.
It seems the traveler spent most of their money on alcohol already.` },
      },
      { label: 'Step Around Them', outcome: { text: 'You carefully step around the sleeping traveler and continue along the road, leaving them to sleep it off.' } },
    ],
  },
  {
    id: 're_global_passed_out_wanderer', title: 'The Passed-Out Wanderer',
    text: `A traveler is sprawled beside the road, leaning awkwardly against a tree with several empty bottles scattered around them. One hand still loosely grips a half-empty flask, while the strong smell of alcohol lingers in the air.
As you approach, the traveler lets out a faint snore but makes no effort to move. Judging by the number of empty bottles around them, they’ve clearly had far too much to drink and ended up passing out before reaching their destination.`,
    choices: [
      { label: 'Leave Them Alone', outcome: { text: 'Seeing no reason to get involved, you leave the drunken traveler to their rest and continue on your journey.' } },
      { label: 'Extract Their Soul Essence', outcome: { text: `Seeing an opportunity, you approach the unconscious traveler and begin forcibly extracting their Soul Essence.
The traveler shifts slightly during the process but remains too intoxicated to wake. Once the extraction is complete, you absorb the essence into your body, only to find yourself immediately regretting the decision.
“Ugh... that’s foul! It’s like licking the bottom of a moldy barrel!”`, soul_delta: 5 } },
      {
        label: 'Search Their Belongings', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: `You carefully inspect the traveler’s belongings, searching through their pockets and a small leather pouch resting beside them.
After some rummaging, you discover a decent handful of coins tucked away among their possessions. You quietly take the money before leaving the traveler to their drunken slumber.`, gold_delta: 'medium' },
        on_failure: { text: `You search through the traveler’s belongings, checking their pockets and examining the scattered bottles.
Unfortunately, most of what you find consists of empty flasks, crumpled papers, and worthless trinkets. It seems the traveler has already spent most of their money on alcohol.
Finding nothing worth taking, you leave them where they are.` },
      },
    ],
  },
  {
    id: 're_global_mercenary_challenge_arm', title: 'The Mercenary’s Challenge',
    text: `A female mercenary sits beside a campfire, casually enjoying a drink with her weapons resting nearby. A flat stump stands between her and an empty seat. Noticing you, she grins and rests her elbow on the stump.
“Hey, you! Think you’ve got some strength? Beat me at arm-wrestling, and I’ll give you a good time. Lose, and you’ll owe me a few coins. Deal?”`,
    choices: [
      {
        label: 'Accept Her Challenge', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: `You take the seat and accept her challenge. After a brief struggle, you manage to overpower the mercenary and slam her hand against the stump.
“Hahaha! Well, you got me! Come closer, handsome. A deal’s a deal!”
She playfully beckons you over, and the two of you spend some private time together by the campfire.
Afterward, you absorb the Soul Essence, its delightful taste spreading through your body.
“Mmm... now that’s delicious! I could get used to this!”`, soul_delta: 10 },
        on_failure: { text: `You give the challenge your best effort, but the mercenary effortlessly pins your hand against the stump.
“Hahaha! That’s it? I’ve seen drunk goblins put up a better fight! Pay up, little weakling.”`, gold_delta: '-small' },
      },
      { label: 'Decline Her Challenge', outcome: { text: `You politely decline, prompting the mercenary to raise an eyebrow.
“What’s wrong? Afraid you’ll hurt your little arm? Hahaha! Don’t worry, your secret’s safe with me.”
She returns to her drink, still chuckling at your expense.` } },
    ],
  },
  {
    id: 're_global_mercenary_challenge_drink', title: 'The Mercenary’s Challenge',
    text: `A female mercenary lounges beside a campfire with a keg propped against a log and two mugs in hand. She spots you and waves one of them in your direction.
“Hey, you! Care to settle something? Out-drink me, and I’ll make it worth your while. Tap out first, and you’ll owe me a few coins. Deal?”`,
    choices: [
      {
        label: 'Accept the Drinking Contest', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: `Mug after mug, you keep pace with her. Eventually she slumps back, laughing, and slams her empty mug down.
“Hahaha! Not bad at all! Come here, you’ve earned it. A deal’s a deal!”
She pulls you close, and the two of you spend some private time together by the fire. Afterward, you absorb the Soul Essence, its warm sweetness spreading through your core.
“Mmm... delicious! Tastes like victory with a hint of ale!”`, soul_delta: 10 },
        on_failure: { text: `Somewhere around the fourth mug, the world starts tilting sideways. You slump over, and the mercenary roars with laughter.
“Hahaha! Already? Pay up, lightweight!”`, gold_delta: '-small' },
      },
      { label: 'Decline the Contest', outcome: { text: `You wave off the mug. The mercenary shrugs and takes a long drink.
“More for me, then. Suit yourself.”` } },
    ],
  },
]);