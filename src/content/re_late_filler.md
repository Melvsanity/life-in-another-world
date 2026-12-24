# Late Filler Events

## The Looted Carriage

- **ID:** `re_looted_carriage`
- **TYPE:** Filler event
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

An overturned carriage rests beside the road, its wooden frame badly damaged and several crates scattered across the surrounding area. The cargo appears to have been looted, with broken containers and discarded belongings suggesting that the owners were attacked by bandits.

Despite the mess, some of the cargo remains scattered nearby. A closer inspection might reveal something valuable that the attackers overlooked, though searching through the wreckage could take some time.

### Choice A: Search the Wreckage

**CHECK:** INT, DC: hard

**ON SUCCESS:**

You carefully examine the scattered cargo, checking beneath broken crates and among the discarded belongings. After some searching, you discover a hidden compartment beneath the carriage seat containing several valuables that the bandits apparently overlooked.

You gather what you can before leaving the wreckage behind, pleased with your unexpected find.

**REWARD / PENALTY:** +90 gold

**ON FAILURE:**

You spend some time searching through the scattered cargo, checking the broken crates and discarded belongings. Unfortunately, most of the remaining items are either worthless or too damaged to be of any use.

After finding nothing worth taking, you decide to leave the wreckage behind.

**REWARD / PENALTY:** none

### Choice B: Move On

**CHECK:** none

**TEXT:**

You decide that searching through the wreckage isn’t worth the trouble. Whatever valuables remain aren’t your concern, so you leave the carriage behind and continue along the road.

**REWARD / PENALTY:** none

---

## The High-Rank Adventurers

- **ID:** `re_high_rank_adventurers`
- **TYPE:** Filler event
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

A group of well-equipped adventurers has established a temporary camp near the road. Several weapons and pieces of armor are laid out beside their belongings, while their leader appears to be discussing preparations for an upcoming dungeon raid with the rest of the party.

As you approach, you notice that they’re carrying considerably more supplies than ordinary adventurers. With a dangerous expedition ahead of them, they might be interested in purchasing additional goods before setting out.

### Choice A: Offer Your Supplies

**CHECK:** CHA, DC: hard

**ON SUCCESS:**

You approach the party and present your supplies, emphasizing their usefulness for the upcoming expedition. After some discussion, their leader becomes interested and agrees to purchase a considerable quantity of your goods.

The adventurers finish inspecting the supplies and hand over the agreed payment before returning to their preparations.

**REWARD / PENALTY:** +100 gold

**ON FAILURE:**

You approach the party and attempt to convince them to purchase your supplies. However, their leader quickly dismisses your offer, explaining that they’ve already prepared everything they need.

With no interest in making a purchase, the adventurers return to their preparations while you move on.

**REWARD / PENALTY:** none

### Choice B: Examine Their Supplies

**CHECK:** INT, DC: medium

**ON SUCCESS:**

You carefully examine the adventurers’ equipment and supplies, noticing that they’ve overlooked a few important essentials for their upcoming expedition. You point out the missing items and explain why they might need them.

Their leader considers your observation before agreeing to purchase some additional supplies. Grateful for your advice, the party pays for the goods before returning to their preparations.

**REWARD / PENALTY:** +45 gold

**ON FAILURE:**

You examine the party’s equipment, trying to identify anything they might have overlooked. Unfortunately, their preparations appear more thorough than you expected, and you fail to find anything worth mentioning.

The adventurers continue organizing their supplies, leaving you with no opportunity to make a sale.

**REWARD / PENALTY:** none

### Choice C: Wish Them Luck

**CHECK:** none

**TEXT:**

You keep your wares to yourself and wish the party luck on their raid. Their leader gives you a brief nod before turning back to the preparations.

**REWARD / PENALTY:** none

---

## The Noble’s Carriage

- **ID:** `re_nobles_carriage`
- **TYPE:** Filler event
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

The sound of hooves and turning wheels draws your attention as a lavish carriage rolls up the road behind you. Armed guards ride alongside it, their polished armor bearing the crest of a noble house. The carriage slows to a stop beside you, and one of the guards waves you over.

The curtain parts just enough to reveal a noblewoman in fine traveling clothes. She doesn’t bother to look at you directly.

“I am returning to my family’s lands, and the road has been dreadfully dull. You there. What are you carrying?”

### Choice A: Offer Your Best Standard Item

**CHECK:** CHA, DC: medium

**ON SUCCESS:**

You present your finest item and describe it with calm confidence. Noticing the weariness in her face after the long journey, you mention how it might ease the strain of the road. She considers it for a moment, then signals a guard to pay you.

“Acceptable. Take this for your trouble.”

**REWARD / PENALTY:** +45 gold

**ON FAILURE:**

You present your goods, but the noblewoman barely glances at them before dismissing you with a wave of her hand.

The guard closes the curtain, and the carriage rolls on down the road.

**REWARD / PENALTY:** none

### Choice B: Offer a Curated Bundle

**CHECK:** CHA, DC: hard

**ON SUCCESS:**

You select your best items and arrange them into a tidy bundle, presenting it as a collection fit for a lady of her standing. The noblewoman studies it for a long moment, then lets out a quiet, approving hum.

A guard hands over a heavy purse, and the carriage resumes its journey.

**REWARD / PENALTY:** +80 gold

**ON FAILURE:**

You present the bundle, but the noblewoman isn’t impressed by the assortment. One of the guards steps forward and waves you off before you can say more.

The carriage departs, leaving you with your goods intact.

**REWARD / PENALTY:** none

### Choice C: Bow and Step Aside

**CHECK:** none

**TEXT:**

You bow politely and say you carry nothing worthy of her attention. The guard waves you off, and the carriage rolls on down the road.

**REWARD / PENALTY:** none

---

## The Traveling Gambler

- **ID:** `re_traveling_gambler`
- **TYPE:** Filler event
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

A man sits beneath a roadside tree, casually rolling a pair of dice between his fingers. Several gold coins are scattered across the small wooden table in front of him, suggesting he’s been entertaining himself with a few games.

As you approach, he notices your interest and gives you a confident smile. He introduces himself as a traveling gambler and offers you a chance to play. However, he makes it clear that he doesn’t bother with small wagers. If you’re interested, you’ll need to be prepared to risk a considerable amount of gold.

### Choice A: Accept the Challenge

**CHECK:** INT, DC: medium

**COST:** Gold (50)

**ON SUCCESS:**

You carefully observe the gambler’s movements, paying close attention to how he handles the dice. When they finally settle, you realize you’ve managed to outplay him.

His confident expression fades as he reluctantly pushes the winnings across the table before gathering his belongings.

**REWARD / PENALTY:** +100 gold

**ON FAILURE:**

Despite carefully watching the gambler’s movements, you fail to anticipate his strategy. The dice settle, revealing your loss.

The gambler collects your wager with a satisfied grin, leaving you with considerably less gold than before.

**REWARD / PENALTY:** none

### Choice B: Raise the Stakes

**CHECK:** INT, DC: hard

**COST:** Gold (100)

**ON SUCCESS:**

You decide to take a bigger risk and agree to a much higher wager. After carefully studying the gambler’s movements, you manage to outplay him once again.

He stares at the dice for a moment before reluctantly pushing the winnings across the table. His confidence seems to have faded considerably.

**REWARD / PENALTY:** +250 gold

**ON FAILURE:**

You confidently accept the higher wager, but the gambler proves far more experienced than you anticipated. Despite your efforts, the dice settle in his favor.

He grins as he collects your gold, clearly pleased with the outcome of the game.

**REWARD / PENALTY:** none

### Choice C: Walk Away

**CHECK:** none

**TEXT:**

You politely decline the invitation and continue along the road. The gambler shrugs and returns his attention to the dice, seemingly unfazed by your decision.

**REWARD / PENALTY:** none

---

## The Traveling Bard

- **ID:** `re_traveling_bard`
- **TYPE:** Filler event
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

You are resting beside a campfire when a gentle melody drifts through the air. The sound of a flute comes from somewhere nearby, accompanied by the occasional crackle of the fire.

Following the music, you spot a traveling bard sitting on a nearby log, playing a simple tune. She notices you watching and eventually approaches, striking up a brief conversation.

During your exchange, she mentions that business has been slow lately and she’s running short on gold.

### Choice A: Make an Indecent Proposal

**CHECK:** CHA, DC: medium

**ON SUCCESS:**

You suggest exchanging gold for a private intimate encounter. She hesitates, considering your offer before eventually agreeing.

Before heading somewhere private, she gives you a firm reminder to be careful and not leave her with any unwanted consequences.

The two of you spend some intimate time together away from the campfire. Afterward, you settle the agreed payment and part ways.

As you absorb the Soul Essence, a delightful sensation spreads through your core.

“Mmm... delicious! Sweet and soothing... almost like that lovely melody she was playing!”

**REWARD / PENALTY:** −25 gold, +10 Soul

**ON FAILURE:**

She stares at you in disbelief before angrily slapping you across the face.

“Is that seriously what you think I’m here for?!”

She storms off, leaving you nursing your bruised pride.

**REWARD / PENALTY:** −1 CHA

### Choice B: Request a Performance

**CHECK:** none

**COST:** Gold (40)

**TEXT:**

You ask whether she’d be willing to perform a song for you. Her expression brightens at the offer, and she happily accepts.

She returns to her seat beside the campfire and plays a lively tune, filling the quiet air with music. You pay her afterward, and she thanks you before returning to her flute.

**REWARD / PENALTY:** none

### Choice C: Listen for a While

**CHECK:** none

**TEXT:**

You tell her you have no coin to spare, but you’d gladly listen to a tune or two. She smiles, plays a short melody, and wishes you well as you part ways.

**REWARD / PENALTY:** none