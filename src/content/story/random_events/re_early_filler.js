// ── Early filler events ──
import { defineEvents } from '../define';

export const EARLY_FILLER_EVENTS = defineEvents({ phase: ['early'], category: 'filler' }, [
  // ── Gold focus ──
  {
    id: 're_rookie_adventurers', title: 'The Rookie Adventurers',
    text: 'While traveling along the road, you encounter a small party of rookie adventurers heading toward a nearby village. Their equipment looks relatively new, and their F-rank adventurer badges suggest they are still inexperienced. They chat excitedly about their upcoming adventure.',
    choices: [
      {
        label: 'Offer a Basic Healing Potion', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'You approach the party and present your healing potion, explaining its usefulness during dangerous encounters. After a brief discussion, the adventurers agree to buy it.', gold_delta: 10 },
        on_failure: { text: `The adventurers stare at the potion before one of them raises an eyebrow.
“A healing potion? Brilliant! What’s next, are you going to sell us water and tell us it keeps us hydrated?”
The others burst into laughter and reject your offer.` },
      },
      {
        label: 'Pitch a Supply Bundle', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You pitch a bundle containing a healing potion and a combat scroll, explaining how useful both could be on their adventures. The party agrees to buy the bundle.', gold_delta: 35 },
        on_failure: { text: 'You try convincing the party to buy more than just a healing potion, but they aren’t interested.' },
      },
      { label: 'Wish Them Luck', outcome: { text: 'You wish the rookies luck on their first adventure. They thank you with wide grins and head off down the road, still chatting excitedly.' } },
    ],
  },
  {
    id: 're_drunken_villager', title: 'The Drunken Villager',
    text: 'You come across a drunken villager sitting beneath a tree along the roadside. An empty flask rests beside the villager, whose clothes are slightly disheveled. Every now and then, a groan escapes as the villager clutches their stomach.',
    choices: [
      {
        label: 'Offer a Basic Antidote', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You present your antidote potion and explain that it might help with their unpleasant condition. The villager examines the bottle, then eagerly agrees to buy it, offering twice its usual price.', gold_delta: 20 },
        on_failure: { text: `You try explaining the usefulness of your antidote, but the villager interrupts with a dismissive wave.
“An antidote? What do you think I drank, snake venom? Get out of here with your fancy water! I’ve had better medicine from a puddle!”
They burst into laughter at their own joke before returning to their flask.` },
      },
      { label: 'Ignore Them', outcome: { text: 'You leave the drunken villager to their rest and continue along the road. They barely notice you leaving, mumbling something unintelligible before closing their eyes again.' } },
    ],
  },
  {
    id: 're_exhausted_courier', title: 'The Exhausted Courier',
    text: 'As you travel along the road, you notice a lone courier resting beneath a roadside tree. A leather satchel hangs from their shoulder, and a sealed bundle of letters is tucked safely inside. The courier looks exhausted, taking a moment to catch their breath before continuing the journey.',
    choices: [
      {
        label: 'Offer a Basic Stamina Potion', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'You present your stamina potion and explain how it could help them continue their journey. The courier looks relieved by the offer and agrees to buy one.', gold_delta: 10 },
        on_failure: { text: `You explain the benefits of your stamina potion, but the courier shakes their head.
“Appreciate the offer, but I think I’ll manage. If I bought something every time I got tired, I’d be bankrupt before delivering half my letters.”
They adjust their satchel and return to resting.` },
      },
      { label: 'Keep Walking', outcome: { text: 'You leave the courier to rest and continue along the road. They give you a brief nod before returning their attention to the journey ahead.' } },
    ],
  },
  {
    id: 're_mage_last_reserve', title: 'The Mage’s Last Reserve',
    text: `A small campsite has been set up beside the road, where a party of mid-ranking adventurers is busy packing their belongings. Their equipment looks considerably better than that of the rookies you’ve encountered before, with several weapons and pieces of armor showing signs of regular use.
As you pass nearby, the party’s mage notices your supplies and approaches. She explains that they’ve used most of their mana potions during their previous assignment and asks if you have any available for sale.`,
    choices: [
      {
        label: 'Sell Mana Potion', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'You present your Standard Mana Potion and explain its usefulness for restoring magical energy. The mage examines the bottle before agreeing to purchase it.', gold_delta: 40 },
        on_failure: { text: 'You explain the benefits of your mana potion, but the mage isn’t convinced. She hands the bottle back and returns to packing her supplies.' },
      },
      {
        label: 'Fake Its Quality', stat_check: { stat: 'cha', dc: 'hard' },
        on_success: { text: 'You present a Basic Mana Potion while confidently claiming it’s a higher-quality version. The mage inspects the bottle briefly before accepting your explanation. Satisfied with the purchase, she hands over the payment and returns to her companions.', gold_delta: 75 },
        on_failure: { text: `The mage carefully examines the potion and quickly notices that something isn’t right. After realizing you’ve tried to deceive her, her expression turns furious.
“Are you seriously trying to pass this off as a Standard Potion? Do you take me for an idiot?”
She threatens to report your dishonest dealings and demands compensation for wasting her time. With little choice, you surrender the potion without receiving payment.`, gold_delta: -40 },
      },
      { label: 'Wish Her Luck', outcome: { text: 'You tell the mage you have nothing to spare and wish the party a safe journey. She nods her thanks and returns to her packing.' } },
    ],
  },
  {
    id: 're_lone_adventurer', title: 'The Lone Adventurer',
    text: `While traveling along the road, you spot a lone adventurer heading toward a nearby village. Their equipment shows signs of regular use, and a worn adventurer’s insignia is attached to their gear. They appear to have finished an expedition and are making their way home.
Seeing an opportunity, you approach them and offer to sell some of your wares. The adventurer glances at your supplies before giving you a thoughtful look.`,
    choices: [
      {
        label: 'Offer Your Wares', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: `You present your supplies and explain their usefulness for future expeditions. The adventurer considers your offer before selecting a few items.
“Not a bad deal. I’ll take these.”
They hand over the agreed payment before continuing along the road.`, gold_delta: 40 },
        on_failure: { text: `You try convincing the adventurer to purchase your supplies, but they quickly recognize your sales pitch.
“Save your breath. I’ve been on the road long enough to know when someone’s trying too hard to make a sale.”
They decline your offer and continue toward the village.` },
      },
      { label: 'Continue Walking', outcome: { text: 'You decide not to bother the adventurer and continue along the road. They give you a brief nod as you pass before returning their attention to the journey.' } },
    ],
  },
  {
    id: 're_lost_peddler', title: 'The Lost Peddler',
    text: `A short distance ahead, you notice a peddler standing beside the road, studying a map with a puzzled expression. They turn it around several times, comparing the markings with the surrounding landscape, but seem unable to make sense of the directions.
When you approach, the peddler looks up with a hopeful expression and asks if you could help them find the nearest village.`,
    choices: [
      {
        label: 'Help Read the Map', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: `You take a closer look at the map, studying its markings and comparing them with the nearby roads. After a moment, you manage to identify their current position and point out the correct route to the village.
The peddler checks your directions and gives you a relieved smile. Grateful for your help, they offer you a small reward before setting off.`, gold_delta: 20 },
        on_failure: { text: `You carefully examine the map, trying to match its markings with the surrounding landscape. Unfortunately, the roads look more alike than you expected, and you can’t confidently determine which direction leads to the village.
The peddler takes the map back with a disappointed sigh and resumes trying to figure out the route on their own.` },
      },
      { label: 'Admit You Don’t Know', outcome: { text: 'You tell the peddler that you’re unfamiliar with the area and can’t offer any useful directions. They nod understandingly and return their attention to the map as you continue along the road.' } },
    ],
  },
  {
    id: 're_passing_caravan', title: 'The Passing Caravan',
    text: `A small caravan makes its way along the road, its wagons loaded with goods and supplies. Merchants and guards travel alongside them, occasionally stopping to adjust their cargo or check the road ahead.
As you approach, one of the merchants notices your wares. After a brief look, they seem interested in what you have to offer.`,
    choices: [
      {
        label: 'Offer Your Wares', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'The merchant examines your goods before agreeing to a purchase. You manage to strike a decent deal.', gold_delta: 40 },
        on_failure: { text: 'The merchant considers your asking price too high and decides not to buy anything.' },
      },
      {
        label: 'Propose a Bulk Deal', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You convince the merchant that buying several supplies at once would save them the trouble of finding another seller. They agree to your offer.', gold_delta: 90 },
        on_failure: { text: 'The merchant isn’t convinced that your goods are worth buying in bulk. They politely decline.' },
      },
      {
        label: 'Assess Their Needs', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'After observing the caravan’s cargo, you notice they’re running low on certain supplies. You recommend goods that would be useful for their journey, securing a profitable sale.', gold_delta: 50 },
        on_failure: { text: 'Your assessment proves inaccurate. The merchant already has enough of what you suggested and loses interest in your offer.' },
      },
      { label: 'Keep Walking', outcome: { text: 'You decide not to disturb the caravan and continue along the road. The merchants return to adjusting their cargo.' } },
    ],
  },

  // ── Soul focus ──
  {
    id: 're_mercenary_camp', title: 'The Mercenary’s Camp',
    text: 'While traveling along the road, you notice a thin trail of smoke rising from the nearby woods. Curious, you follow it and discover a small campsite tucked away among the trees. A lone female mercenary sits beside the campfire, with her weapons and equipment resting nearby. She appears to have just returned from a scouting assignment and welcomes your approach with a curious smile. After a brief conversation, she offers you a place beside her.',
    choices: [
      {
        label: 'Accept Her Invitation', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: `The mercenary smiles at your acceptance and leads you toward her tent. The two of you share an intimate moment away from the road and the worries of the journey.
Afterward, you absorb the Soul Essence gained from the encounter. A delightful sweetness spreads through your core, leaving you feeling pleasantly satisfied.
“Mmm... delicious! Now that’s a lovely way to spend some time!”`, soul_delta: 10, gold_delta: -10 },
        on_failure: { text: `You accept her invitation, but she studies you for a moment and shakes her head with a polite smile.
“Sorry, not feeling it today. Maybe another time.”
She turns back to her fire, leaving you with nothing but a missed opportunity.` },
      },
      { label: 'Share Her Camp', outcome: { text: `You politely decline her invitation but offer to keep her company for a while. The mercenary accepts, sharing her meal and telling you a few stories about her recent scouting assignment.
You chat beside the fire before parting ways.` } },
    ],
  },
  {
    id: 're_broken_carriage', title: 'The Broken Carriage',
    text: `As you travel along the road, you come across a carriage stopped along the roadside. One of its wheels has broken, leaving the carriage tilted awkwardly to one side. The driver is inspecting the damage while a woman traveling inside steps out to see what happened.
She explains that she’s on her way to the city and is growing concerned about the delay. After noticing your approach, she asks if you might be able to help.`,
    choices: [
      {
        label: 'Help Repair the Wheel', stat_check: { stat: 'str', dc: 'easy' },
        on_success: { text: `You get to work repairing the damaged wheel, managing to secure it well enough for the carriage to continue its journey. The woman thanks you, but admits she has no extra gold to offer as payment.
After a brief conversation, you make a rather different proposal. She raises an eyebrow at your suggestion before breaking into an amused smile. Apparently, she’s not entirely opposed to the idea.
The two of you retreat into the carriage for some private company while the driver waits outside. Afterward, you absorb the Soul Essence, its pleasant sweetness spreading through your core.
“Mmm... sweet and satisfying! Definitely a better reward than a handful of coins!”`, soul_delta: 10 },
        on_failure: { text: `You struggle with the damaged wheel, trying several ways to get it back into place, but nothing seems to work. The woman watches your efforts before letting out a sigh.
“Well, I appreciate the enthusiasm. Perhaps next time we should hire someone who actually knows how carriages work.”
The driver chuckles while you step aside, leaving them to figure out another solution.` },
      },
      { label: 'Ignore the Carriage', outcome: { text: 'You decide not to get involved and continue along the road. The driver returns to inspecting the broken wheel while the woman gives you a brief, disappointed glance before climbing back inside.' } },
    ],
  },
  {
    id: 're_returning_adventurer', title: 'The Returning Adventurer',
    text: `While traveling along the road, you encounter a woman in her twenties, a novice adventurer, making her way toward a nearby village. Her equipment looks worn from use, and a collection of gathered materials hangs from her backpack. Judging by her tired appearance, she’s likely just finished a gathering mission.
Seeing an opportunity, you approach her and offer a small bundle of supplies at a discounted price. She examines the items with interest but soon admits that she doesn’t have enough gold to afford them. After a moment of consideration, you come up with another way she could settle the payment.`,
    choices: [
      {
        label: 'Suggest Another Way', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: `You explain your alternative proposal. The adventurer looks at you for a moment, seemingly weighing the offer, before finally agreeing.
She glances around to make sure no one is nearby, then gestures toward a tree a short distance from the road. The two of you step behind it and spend some private time together.
Afterward, you absorb the Soul Essence. A delightful sweetness spreads through your core, leaving you pleasantly satisfied.
“Mmm... delicious! Who knew a little business negotiation could turn out this sweet?”`, soul_delta: 10, gold_delta: -28 },
        on_failure: { text: `The adventurer takes a step back, giving you a disgusted look.
“Excuse me? You approached me offering supplies, and now you’re suggesting that? What kind of creep are you?”
She scoffs and shakes her head.
“Why don’t you take that charming little sales pitch to a brothel? Though, judging by how desperately you’re begging for attention, I doubt even they’d be interested.”
She turns away and quickens her pace, leaving you with your unsold merchandise.` },
      },
      {
        label: 'Give Her a Free Sample', cost: { gold: 10 },
        outcome: { text: `You decide not to push your luck. With a disappointed sigh, you pull out a healing potion and hand it to her.
“Too bad. Consider it a free sample.”
The adventurer accepts the potion with a grateful smile, thanks you for your generosity, and continues toward the village.` },
      },
      { label: 'Continue Along the Road', outcome: { text: 'You decide not to push your luck and let the adventurer go on her way. She gives you a tired nod and continues toward the village.' } },
    ],
  },
  {
    id: 're_herb_gatherer', title: 'The Herb Gatherer',
    text: `While traveling along the road, you notice a woman gathering herbs near a patch of bushes. A small basket rests beside her, already filled with freshly picked plants. As you approach, she notices your supplies and gives you a friendly smile.
“You’re carrying quite a few things. Are you interested in buying some herbs? I’ve gathered more than I need, and I could use a little extra gold.”`,
    choices: [
      { label: 'Buy Her Herbs', cost: { gold: 15 }, outcome: { text: 'You agree to purchase her gathered herbs. She happily accepts the payment and hands you the basket, thanking you for the business.' } },
      {
        label: 'Make an Indecent Proposal', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: `Instead of accepting her offer, you make a rather inappropriate suggestion, proposing a private encounter behind the nearby bushes in exchange for 20 Gold.
The woman looks surprised by your proposition, but after a moment of consideration, she reluctantly agrees. The two of you slip behind the bushes for some private time together.
Afterward, you settle the agreed payment and go your separate ways. As you absorb the Soul Essence, a pleasant warmth spreads through your core.
“Mmm... now that’s delicious! Sweet and refreshing... almost like those herbs she was selling!”`, soul_delta: 10, gold_delta: -20 },
        on_failure: { text: `The woman’s friendly expression immediately disappears as she realizes what you’re suggesting.
“Excuse me?! What kind of person do you think I am?”
She angrily gathers her basket and threatens to report your behavior to the guards unless you compensate her for the trouble.
Not wanting to attract unwanted attention, you reluctantly hand over 30 Gold. She takes the money and quickly leaves.`, gold_delta: -30 },
      },
      { label: 'Politely Decline', outcome: { text: 'You politely decline her offer and continue along the road. The woman gives you a small nod before returning to her herb gathering.' } },
    ],
  },
  {
    id: 're_traveling_seamstress', title: 'The Traveling Seamstress',
    text: `Along the road, you notice a small traveling wagon parked beneath the shade of a tree. Beside it, a woman is busy repairing a piece of clothing, carefully stitching a tear in the fabric.
As you approach, she pauses her work and greets you with a friendly smile. She explains that she’s a traveling seamstress, moving between settlements to find customers. Unfortunately, business has been slow lately, and she’s struggling to earn enough gold to continue her journey.`,
    choices: [
      {
        label: 'Make an Indecent Proposal', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: `You make a rather personal proposal, offering her gold in exchange for a private intimate encounter.
The seamstress pauses, clearly caught off guard by your suggestion. After a moment, however, she considers the offer and eventually agrees.
She sets her sewing aside and invites you behind the wagon, where the two of you share some private time together.
Afterward, you settle the agreed payment and part ways. As you absorb the Soul Essence, a pleasant warmth spreads through your core.
“Mmm... so sweet! Soft and delicate... almost like being wrapped in a freshly made blanket!”`, soul_delta: 10, gold_delta: -25 },
        on_failure: { text: `The seamstress’s friendly smile disappears as she realizes what you’re suggesting.
“Excuse me? I’m trying to earn an honest living, not entertain strange travelers!”
She angrily picks up a nearby bundle of cloth and throws it at you before telling you to leave.
You decide it’s best not to argue and quickly move on.`, stat_delta: { cha: -1 } },
      },
      {
        label: 'Request a Clothing Repair', cost: { gold: 20 },
        outcome: { text: `You ask whether she could repair a tear in your clothing. The seamstress gladly accepts the work and carefully examines the damaged fabric before getting started.
After a short while, she finishes the repair and hands it back to you. You pay her for the work, and she thanks you with a cheerful smile before returning to her sewing.` },
      },
      { label: 'Wish Her Luck', outcome: { text: 'You tell her you hope business picks up soon and continue along the road. She thanks you with a warm smile and returns to her stitching.' } },
    ],
  },
]);