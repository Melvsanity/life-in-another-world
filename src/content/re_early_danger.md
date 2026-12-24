# Early Danger Events

## The Roadside Honey Trap

- **ID:** `re_danger_honey_trap`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

A woman standing beside the road catches your attention. With a charming smile, she approaches and gestures toward the nearby woods.

“Looking for some company? For a few coins, I can make your journey a little more enjoyable. Nobody needs to know.”

She gives you a playful wink, waiting for your answer.

### Choice A: Accept Her Offer

**CHECK:** VIT, DC: easy

**ON SUCCESS:**

You follow her behind the trees and spend some private time together.

“Well, that was fun! You’re welcome to come find me again sometime.”

She gives you a playful wink before fixing her clothes and heading back toward the road.

You absorb her Soul Essence, feeling a pleasant sweetness spread through your core.

“Mmm... delicious! Sweet and refreshing... what a lovely little surprise!”

**REWARD / PENALTY:** −20 gold, +10 Soul

**ON FAILURE:**

While spending time together, you notice a strange, sweet perfume filling the air. Before long, your head grows heavy and everything goes dark.

You eventually wake up with an intense headache. The woman is nowhere to be found, and a few coins are missing from your pocket.

“Ugh... my head... That perfume was definitely not as innocent as it smelled...”

**REWARD / PENALTY:** −30 gold

### Choice B: Politely Decline

**CHECK:** none

**TEXT:**

You shake your head and continue along the road. The woman shrugs and looks for another traveler.

**REWARD / PENALTY:** none

### Choice C: Threaten to Report Her

**CHECK:** none

**REQUIRE:** `lore_honey_trap_heard`

**TEXT:**

Remembering the peddlers’ warning, you recognize her trick.

You confront her and threaten to report her pickpocketing to the guards. Her confident smile disappears, and she quickly tries to bargain.

“Wait! We can work something out, can’t we? How about a little private company? No charge! Just promise you won’t tell anyone.”

You accept her offer and spend some private time together.

Afterward, you absorb her Soul Essence before letting her go.

“Mmm... sweet! And I didn’t even have to pay for it.”

**REWARD / PENALTY:** +10 Soul

---

## The Peddler’s New Formula

- **ID:** `re_danger_peddler_new_formula`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

A traveling peddler approaches you with a small bag of potion bottles hanging from his shoulder.

“Hey, traveler! Care for a potion? I’ve got a brand-new formulation that’s more effective than the usual ones!”

He holds up a bottle with a confident smile.

“Just a few coins! Why pay more when you can get something even better for less?”

He eagerly waits for your answer.

### Choice A: Buy a Sample

**CHECK:** none

**COST:** Gold (10)

**TEXT:**

You decide to give his new formulation a try and purchase one bottle.

However, after inspecting its contents more carefully, you realize the potion is heavily diluted with water and offers little of its supposed benefits.

“Seriously? This is barely a potion! I’ve been had!”

**REWARD / PENALTY:** none

### Choice B: Examine the Potion

**CHECK:** INT, DC: easy

**ON SUCCESS:**

You carefully inspect the bottle and notice something unusual about its contents.

After examining it more closely, you realize the potion is heavily diluted with water and made with cheap ingredients.

“Nice try. You’re not fooling me with this watered-down junk.”

The peddler awkwardly takes back the bottle and quickly moves along.

**REWARD / PENALTY:** none

**ON FAILURE:**

You inspect the bottle but find nothing particularly suspicious.

Convinced by his sales pitch, you purchase one as a sample.

After examining its contents more carefully, you realize the potion is heavily diluted with water.

“Ugh... I should’ve looked closer before buying this.”

**REWARD / PENALTY:** −10 gold

### Choice C: Call Out His Scam

**CHECK:** none

**REQUIRE:** `lore_diluted_potion_heard`

**TEXT:**

Remembering what you heard from the adventurers, you immediately recognize the peddler’s trick.

You confront him about his diluted potions and threaten to report his fraudulent sales to the guards.

His confident expression quickly changes.

“Wait! There’s no need to make a fuss! Here, take a few coins for your trouble. Let’s just forget this happened.”

You accept his payment, and the peddler quickly leaves before attracting any more attention.

**REWARD / PENALTY:** +5 gold

### Choice D: Walk Away

**CHECK:** none

**TEXT:**

You wave the peddler off and continue along the road. He shrugs and goes looking for another customer.

**REWARD / PENALTY:** none

---

## The Injured Traveler

- **ID:** `re_danger_injured_traveler`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

Beside a tree near the road, you notice a traveler lying on the ground. He clutches his side, groaning in pain as he weakly raises one hand toward passing travelers.

“Help... someone... please...”

He looks badly injured, struggling to move as he calls out for assistance.

### Choice A: Ignore Him

**CHECK:** none

**TEXT:**

You decide not to get involved and continue along the road.

Behind you, the man keeps shouting for help, groaning and begging someone to stop. You pay him no mind and keep walking.

**REWARD / PENALTY:** none

### Choice B: Help Him

**CHECK:** INT, DC: easy

**ON SUCCESS:**

You kneel beside the traveler, but something feels off. His wound looks too clean, and his other hand is hidden beneath his coat.

“Nice act. Now show me what’s in your hand.”

The man’s expression twists. He scrambles to his feet and bolts into the woods, a knife clattering to the ground behind him.

**REWARD / PENALTY:** none

**ON FAILURE:**

You approach the injured traveler to see if he needs assistance.

The moment you get close, he suddenly springs up and grabs you, pressing a knife against your neck.

“Don’t move! Hand over all your gold coins, now!”

You have little choice but to surrender your money. The robber snatches your coins before quickly disappearing into the nearby woods.

“Ugh... So much for helping someone in need!”

**REWARD / PENALTY:** −30 gold

---

## The Peddler’s Cheap Potions

- **ID:** `re_danger_peddler_cheap_potions`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

A small stall has been set up along the roadside, with rows of potion bottles neatly displayed across a spread-out carpet. A peddler sits behind it, eagerly waving at passing travelers.

“Come take a look! I’ve got a brand-new potion formulation. More effective and longer-lasting than the usual stuff!”

He picks up a bottle and proudly displays it.

“Buy in bulk, and I’ll give you an even better deal! These will sell like hotcakes!”

Something about his offer seems almost too good to be true.

### Choice A: Buy a Bulk Batch

**CHECK:** none

**COST:** Gold (60)

**TEXT:**

You decide to take advantage of his generous offer and purchase a bulk batch of potions, hoping to resell them for a decent profit.

Unfortunately, a few days later, you discover that the entire batch has spoiled. Upon closer inspection, the potions were heavily diluted and made with cheap ingredients to increase their volume.

The peddler is nowhere to be found.

“Wait... these are practically flavored water! What a waste of gold!”

**REWARD / PENALTY:** none

### Choice B: Examine the Potions

**CHECK:** INT, DC: medium

**ON SUCCESS:**

You carefully inspect one of the bottles, examining its contents and ingredients.

After a closer look, you notice that the potion is heavily diluted and made with suspiciously cheap materials.

“Not bad for someone trying to sell watered-down garbage.”

You confront the peddler about his fraudulent products. Realizing his scheme has been exposed, he quickly packs his belongings and leaves.

**REWARD / PENALTY:** none

**ON FAILURE:**

You carefully examine the bottles but fail to notice anything suspicious.

Convinced that the peddler’s offer is genuine, you purchase a bulk batch before continuing your journey.

A few days later, the entire batch spoils. The potions were heavily diluted and made with cheap ingredients.

“Seriously?! I should’ve known better!”

**REWARD / PENALTY:** −60 gold

### Choice C: Threaten to Report Him

**CHECK:** none

**REQUIRE:** `lore_counterfeit_potions_heard`

**TEXT:**

Remembering the merchants’ warning, you immediately recognize the peddler’s scam.

You confront him and threaten to report his fraudulent business to the guards.

His confident smile quickly disappears.

“Wait, wait! There’s no need to involve the guards! Perhaps we can come to an arrangement?”

He nervously offers you a handful of gold in exchange for keeping quiet.

You accept his payment, leaving the peddler to reconsider his business practices.

**REWARD / PENALTY:** +80 gold

### Choice D: Walk Away

**CHECK:** none

**TEXT:**

Something about the offer makes you uneasy. You wave the peddler off and continue along the road.

“Your loss! These will sell like hotcakes!” he calls after you.

**REWARD / PENALTY:** none

---

## The Roadside Invitation

- **ID:** `re_danger_roadside_invitation`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

As you travel along the road, a woman standing near the treeline catches your attention.

She gives you a charming smile, playfully beckoning you closer with one finger before pointing toward the nearby woods. She then holds up a few coins, suggesting that she’s offering some private company for a small fee.

She gives you a playful wink, waiting for your response.

### Choice A: Accept Her Offer

**CHECK:** CHA, DC: medium

**ON SUCCESS:**

You return her smile and accept the invitation.

She happily leads you behind some nearby bushes, where you spend some private time together.

“Ah... you’re quite the handful, aren’t you?”

Her playful laughter and occasional moans carry through the bushes.

Afterward, she fixes her clothes and gives you a satisfied smile.

“That was fun! Come find me again sometime.”

You pay her for the company before absorbing her Soul Essence.

“Mmm... sweet and satisfying! Definitely worth the price.”

**REWARD / PENALTY:** −30 gold, +10 Soul

**ON FAILURE:**

You follow the woman toward the woods, though something about her appearance seems a little strange.

Before you can reconsider, she suddenly turns around. Her body twists and expands, revealing a monstrous mouth lined with rows of sharp teeth!

It’s a mimic!

The creature lunges toward you, nearly swallowing you whole. You barely manage to escape its jaws, stumbling away with several painful injuries.

“Ugh... That wasn’t a woman! That thing nearly ate me!”

You quickly use a Standard Healing Potion to treat your injuries before continuing your journey.

**REWARD / PENALTY:** −40 gold

### Choice B: Keep Walking

**CHECK:** none

**TEXT:**

Something about the woman’s invitation feels off. You decide not to take the risk and continue along the road.

She shrugs and turns her attention toward other passing travelers.

**REWARD / PENALTY:** none