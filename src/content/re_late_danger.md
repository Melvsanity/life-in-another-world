# Late Danger Events

## A Cry for Help

- **ID:** `re_danger_cry_for_help`
- **TYPE:** Danger
- **REPEATABLE:** Yes
- **EXCLUDE:** none

**TEXT:**

Beside a tree near the road, you notice a woman lying on the ground. She clutches her side, groaning in pain as she weakly raises one hand toward passing travelers.

“Help... please... someone...”

She looks badly injured, struggling to move as she desperately calls for assistance.

### Choice A: Ignore Her

**CHECK:** VIT, DC: hard

**ON SUCCESS:**

You decide to keep your distance and continue along the road.

The injured woman keeps shouting for help, but something about the situation makes you uneasy.

As you pass her, you catch sight of several figures hiding behind the nearby bushes. Realizing it’s an ambush, you quickly change direction and run before they can surround you.

“That was close... Definitely not getting involved in that.”

**REWARD / PENALTY:** none

**ON FAILURE:**

You ignore the injured woman and continue along the road.

She keeps shouting for help, groaning and begging you to stop.

But just as you pass her, several armed men suddenly emerge from the bushes ahead and behind you, blocking both paths.

“Well, look what we have here! Hand over everything you’ve got!”

With no clear way to escape, you’re forced to surrender your belongings. The bandits quickly take your gold before disappearing into the woods.

“Dammit! That was a setup!”

**REWARD / PENALTY:** −100 gold

### Choice B: Help Her

**CHECK:** none

**TEXT:**

You approach the injured woman to see if she needs assistance.

The moment you get close, she suddenly grabs you and pulls out a knife.

“Got you!”

Several armed men emerge from the nearby bushes, surrounding you from every direction.

“Don’t try anything stupid! Hand over everything you’ve got!”

Outnumbered and with a knife held against you, there’s little you can do. The bandits take your gold before leaving you behind.

“Ugh... They actually used an injured woman as bait!”

**REWARD / PENALTY:** −100 gold

### Choice C: Watch Your Surroundings

**CHECK:** none

**REQUIRE:** `lore_bandit_ambush_heard`

**TEXT:**

You remember hearing about bandits using an injured woman as bait to lure unsuspecting travelers into an ambush.

Taking a closer look, you notice several suspicious figures hiding behind the nearby bushes.

“Not falling for that one.”

You quietly change direction and take another route, leaving the woman behind before the bandits can make their move.

**REWARD / PENALTY:** none

### Choice D: Call for the Guards

**CHECK:** none

**TEXT:**

You call out that you’ll fetch the guards and keep walking. The woman falls silent, and the bushes stay still as you leave her behind.

**REWARD / PENALTY:** none