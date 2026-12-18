// src/content/story/define.js
var defineEvents = (defaults, events) => events.map((e) => ({ ...defaults, ...e }));

// src/content/story/random_events/re_0_global_rumor.js
var heard = (topic) => ({ flags: [{ flag: `lore_${topic}_heard` }] });
var GLOBAL_RUMOR_EVENTS = defineEvents({ category: "rumor" }, [
  {
    id: "re_global_rumor_palewoman",
    title: "Whispers of the Pale Woman",
    exclude: heard("palewoman"),
    text: "At a roadside rest stop, two drovers talk in low voices about a beautiful woman who waits alone along the quiet stretches of the road. One swears a friend followed her into the trees and came back with deep gashes and no memory of why. The other says her shadow never matched her body.",
    choices: [
      { label: "Listen closer", outcome: { text: "You catch a few more details about where she was seen and how she smiled.", unlocks: heard("palewoman") } },
      { label: "Move on", outcome: { text: "Probably a story to scare travelers into paying for escorts. You go about your business.", unlocks: heard("palewoman") } }
    ]
  },
  {
    id: "re_global_rumor_tollgang",
    title: "Whispers of the Toll Gang",
    exclude: heard("tollgang"),
    text: "A tired carter grumbles to a passing peddler about bandits who block the road with a fallen tree and an axe. He says the leader is polite about it, and they work with a woman who lures travelers off the road. Pay the toll or lose everything, he says, and never follow a stranger into the woods.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about where the gang strikes and how many there are.", unlocks: heard("tollgang") } },
      { label: "Move on", outcome: { text: "Bandits are a fact of the road. You adjust your pack and keep walking.", unlocks: heard("tollgang") } }
    ]
  },
  {
    id: "re_global_rumor_redlantern",
    title: "Whispers of the Red Lantern Inn",
    exclude: heard("redlantern"),
    text: "A caravan guard leans on his spear and tells a few merchants about a ruined inn that shows a candle in its window at night, though no roof has stood there in years. Men who enter, he says, wake at dawn on bare floorboards, pale and shaky, with a smile they cannot explain.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the ruined inn and the red robe the owner wears.", unlocks: heard("redlantern") } },
      { label: "Move on", outcome: { text: "A ghost story to keep guards awake. You leave them to it.", unlocks: heard("redlantern") } }
    ]
  },
  {
    id: "re_global_rumor_wayshrine",
    title: "Whispers of the Glowing Shrine",
    exclude: heard("wayshrine"),
    text: "A pilgrim in grey robes tells a few travelers that the old wayshrines of Astrae glow when something unnatural passes. Most people only feel a warm tingle, she says, but she once saw a man collapse at a crossroads shrine, clutching his chest as if something had been pulled out of him.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the runes and the offerings pilgrims leave.", unlocks: heard("wayshrine") } },
      { label: "Move on", outcome: { text: "Pilgrims see the goddess in everything. You continue on your way.", unlocks: heard("wayshrine") } }
    ]
  },
  {
    id: "re_global_rumor_wisps",
    title: "Whispers of the Wisp Lights",
    exclude: heard("wisps"),
    text: "Around a roadside fire, a few travelers trade stories about blue lights that drift between the trees at dusk and hum a sweet tune. One says they feel like a warm hand tugging you off the road. Another says a bright flash is all it takes to scare them away.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the humming and what happened to those who followed.", unlocks: heard("wisps") } },
      { label: "Move on", outcome: { text: "Swamp gas and tired eyes. You leave them to their fire.", unlocks: heard("wisps") } }
    ]
  }
]);

// src/content/story/random_events/re_0_global_one_time.js
var GLOBAL_ONE_TIME_EVENTS = defineEvents({ category: "one_time" }, [
  {
    id: "re_global_stat_boulder",
    title: "The Boulder on the Road",
    exclude: { flags: [{ flag: "stat_boulder_done" }] },
    text: 'A boulder has rolled onto the road, and a line of carts waits behind it. A carter waves you over. "Many hands make light work, friend. Or strong ones do."',
    choices: [
      {
        label: "Heave it aside",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You set your shoulder to the stone and push until it grinds off the road. The carters cheer, and your arms burn with pride.", stat_delta: { str: 1 }, exp: "small", unlocks: { flags: [{ flag: "stat_boulder_done" }] } },
        on_failure: { text: "It won\u2019t budge, and something pulls in your back. You limp off as the carters find another way.", unlocks: { flags: [{ flag: "stat_boulder_done" }] } }
      },
      { label: "Let the carters handle it", outcome: { text: "You step back and wish them luck. They manage without you." } }
    ]
  },
  {
    id: "re_global_stat_puzzle",
    title: "The Scholar\u2019s Puzzle Box",
    exclude: { flags: [{ flag: "stat_puzzle_done" }] },
    text: 'A traveling scholar sits on a stump, turning a brass puzzle box in his hands. He grins when he sees your pack. "I\u2019ve carried this for ten years and never opened it. Care to try?"',
    choices: [
      {
        label: "Try to open it",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "Slide, twist, press. The lid clicks open, and the scholar laughs and shakes your hand. The pattern stays in your mind, sharpening it.", stat_delta: { int: 1 }, exp: "small", unlocks: { flags: [{ flag: "stat_puzzle_done" }] } },
        on_failure: { text: "You fiddle until your head throbs. The box stays shut, and your thoughts feel muddy for the rest of the day.", unlocks: { flags: [{ flag: "stat_puzzle_done" }] } }
      },
      { label: "Wish him luck", outcome: { text: "You decline politely. He shrugs and goes back to his puzzle." } }
    ]
  },
  {
    id: "re_global_stat_crowd",
    title: "The Crossroads Crowd",
    exclude: { flags: [{ flag: "stat_crowd_done" }] },
    text: 'A crowd has gathered at a crossroads, waiting on a delayed caravan and bored out of their minds. A pie seller points at you. "You look like you\u2019ve got a story. Give us one!"',
    choices: [
      {
        label: "Tell a story",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You spin a tale of the road, and the crowd hangs on every word. By the end they are cheering, and you feel more at ease with words.", stat_delta: { cha: 1 }, exp: "small", unlocks: { flags: [{ flag: "stat_crowd_done" }] } },
        on_failure: { text: "You lose your thread halfway, and the silence is brutal. Someone coughs. You slink away red-faced and shaken.", unlocks: { flags: [{ flag: "stat_crowd_done" }] } }
      },
      { label: "Slip away quietly", outcome: { text: "You mumble an excuse and melt into the road." } }
    ]
  }
]);

// src/content/story/random_events/re_0_global_filler.js
var GLOBAL_FILLER_EVENTS = defineEvents({ category: "filler" }, [
  {
    id: "re_global_stalled_cart_helpers",
    title: "The Stalled Cart",
    text: "A merchant\u2019s cart sits crooked on the road, one wheel off its axle and sacks of grain spilled across the dirt. The merchant is red-faced and worn out from trying to lift it alone. He asks if you can lend a hand or spare something to keep him going.",
    choices: [
      { label: "Offer him a restorative", outcome: { text: "You hand over something to bring his strength back. He drains it, thanks you, and sets back to work on the wheel.", gold_delta: "small", exp: "small" } },
      {
        label: "Help lift the cart",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You heave the cart up while he slides the wheel back on. Grateful, he pays you for your trouble.", gold_delta: "medium", exp: "medium" },
        on_failure: { text: "The cart is heavier than it looks, and you strain your back before giving up. He thanks you anyway and calls for a passing carter." }
      },
      { label: "Wish him luck", outcome: { text: "You nod and keep walking. His grumbling follows you down the road." } }
    ]
  }
]);

// src/content/story/random_events/re_1_early_filler.js
var EARLY_FILLER_EVENTS = defineEvents({ phase: ["early", "mid"], category: "filler" }, [
  {
    id: "re_global_wandering_peddler",
    title: "The Wandering Peddler",
    text: "A woman leads a mule along the road, its back loaded with clinking jars, bundled herbs, and odd trinkets. She spots your pack and grins, offering to swap a few wares before you both go your separate ways.",
    choices: [
      { label: "Make a Fair Swap", outcome: { text: "You trade a Basic Healing Potion for goods of equal value. She winks, waves goodbye, and continues down the road.", gold_delta: 10, exp: "small" } },
      {
        label: "Hunt for a Bargain",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You dig through her cart and spot a Standard Mana Potion she has priced as a Basic one. She laughs at your sharp eye and lets you have it for a bargain.", gold_delta: 30, exp: "medium" },
        on_failure: { text: "You pick a shiny trinket that turns out to be worth less than it looked. She smiles sweetly as you hand over your coins.", gold_delta: -10 }
      }
    ]
  },
  {
    id: "re_global_roadside_herbalist",
    title: "The Roadside Herbalist",
    text: "A young woman kneels beside the road, a basket at her side, snipping herbs from the ditch. She looks up as you approach, eyeing your pack. She offers to trade fresh herbs and roots for one of your Recovery Potions.",
    choices: [
      { label: "Trade Evenly", outcome: { text: "You swap a Basic Recovery Potion for a bundle of herbs. She thanks you and returns to her picking.", gold_delta: 8, exp: "small" } },
      {
        label: "Ask About Rare Herbs",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You recognize a rare root in her basket and trade a Basic Recovery Potion for it. She smiles, impressed that you know your ingredients, and sells you the root well under its worth.", gold_delta: 28, exp: "medium" },
        on_failure: { text: "You mistake a common weed for something valuable. She tries not to laugh as you hand over your potion.", gold_delta: -8 }
      }
    ]
  },
  {
    id: "re_global_lost_adventurer",
    title: "The Lost Adventurer",
    text: "A young female adventurer stands at a fork in the road, turning a crumpled map in her hands. She was separated from her party during a hunt and has no idea which way they went. When she sees you, she asks if you have anything that could help her find them.",
    choices: [
      { label: "Sell a Basic Tracking Scroll", outcome: { text: "You sell her a Basic Tracking Scroll. She reads it, brightens, and hurries down the left fork.", gold_delta: 10, exp: "small" } },
      {
        label: "Help Her Read the Trail",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You point out fresh bootprints and a snapped branch, and the trail becomes clear. Grateful, she buys a Standard Tracking Scroll in case she gets lost again.", gold_delta: 28, exp: "medium" },
        on_failure: { text: "You lead her the wrong way for a while before you both realize it. Embarrassed, she buys a Basic Tracking Scroll and goes on alone.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_global_shaken_drover",
    title: "The Shaken Drover",
    text: "A drover herding a small flock of sheep keeps glancing at the treeline. He tells you he found wolf tracks near the road this morning, much too fresh for comfort, and asks if you have anything to keep the flock safe on the way to market.",
    choices: [
      { label: "Sell a Basic Scent-Masking Potion", outcome: { text: "You sell him a Basic Scent-Masking Potion. He sprinkles it over the flock and hurries them along.", gold_delta: 8, exp: "small" } },
      {
        label: "Pitch a Safety Bundle",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You explain that a Beast-Ward Scroll covers what the potion cannot. Convinced, he buys two Basic Scent-Masking Potions and a Basic Beast-Ward Scroll.", gold_delta: 25, exp: "small" },
        on_failure: { text: "He says he can\u2019t afford a bundle and buys only a Basic Scent-Masking Potion.", gold_delta: 8 }
      }
    ]
  },
  {
    id: "re_global_pilgrim_of_astrae",
    title: "The Pilgrim of Astrae",
    text: "A pilgrim in a plain grey robe rests on a roadside stone, rubbing his blistered feet. He is walking to a shrine of Astrae, the Goddess of Order, and still has a long way to go. He asks if you have anything to ease the pain.",
    choices: [
      { label: "Sell a Basic Recovery Potion", outcome: { text: "You hand him a Basic Recovery Potion. He drinks it, sighs with relief, and blesses your road in the name of Astrae.", gold_delta: 8, exp: "small" } },
      {
        label: "Upsell a Standard Recovery Potion",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You explain that a Standard Recovery Potion will carry him to the shrine without another rest. He nods and pays the higher price.", gold_delta: 25, exp: "small" },
        on_failure: { text: "He says a pilgrim should not spend too much, and buys the Basic Recovery Potion.", gold_delta: 8 }
      }
    ]
  },
  {
    id: "re_global_stalled_cart",
    title: "The Stalled Cart",
    text: "A merchant\u2019s cart sits crooked on the road, one wheel off its axle and sacks of grain spilled across the dirt. The merchant is red-faced and worn out from trying to lift it alone. He asks if you can help or if you have something to keep him going.",
    choices: [
      { label: "Sell a Basic Stamina Potion", outcome: { text: "You sell him a Basic Stamina Potion. He drains it and sets back to work on the wheel.", gold_delta: 10, exp: "small" } },
      {
        label: "Help Lift the Cart",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You heave the cart up while he slides the wheel back on. Grateful, he pays you for your trouble.", gold_delta: 15, exp: "medium" },
        on_failure: { text: "The cart is heavier than it looks, and you strain your back before giving up. He thanks you anyway and calls for a passing carter." }
      }
    ]
  },
  {
    // Needs the one-time Roadside Companion (re_1_early_one_time.js) to have been met.
    id: "re_global_companion_returns",
    title: "The Roadside Companion Returns",
    gate: { flags: [{ flag: "filler_companion_met" }] },
    exclude: { flags: [{ flag: "filler_companion_suspicious" }] },
    // nothing sets this flag yet
    text: 'The woman in the faded traveling cloak is leaning against the same tree, as if she never left. She spots you and her smile turns warm and knowing. "Well, well. We meet again," she says. "Same arrangement as before, or are you only here to talk?"',
    choices: [
      { label: "Pay the usual fee", cost: { gold: 25 }, outcome: { text: "You hand over the coins. She laughs softly, takes your hand, and leads you back into the shade. When you return to the road, the light has shifted and your essence feels fuller.", soul_delta: 5 } },
      {
        label: "Flirt for a discount",
        cost: { gold: 15 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: 'She rolls her eyes, but she is smiling. "For a regular, fine." She names a lower price and leads you into the trees. You come back lighter in coin and fuller in essence.', soul_delta: 5 },
        on_failure: { text: 'She taps your chest and shakes her head. "Nice try. Come back when you mean it." She returns to her tree, no offense taken.', gold_delta: 15 }
      },
      { label: "Just say hello", outcome: { text: "You tip your head and say you\u2019ll see her around. She grins and waves you off." } }
    ]
  },
  {
    id: "re_global_wandering_dancer",
    title: "The Wandering Dancer",
    text: "A traveling dancer in a bright, patched skirt rests beside her painted cart, ankles bandaged and bells jingling at her wrist. She smiles when she sees you and says she is heading to the next village for the festival, but her feet are not cooperating.",
    choices: [
      { label: "Sell a Basic Healing Potion", outcome: { text: "You hand her a Basic Healing Potion. She drinks it, spins once to test her ankles, and pays with a laugh.", gold_delta: 10, exp: "small" } },
      {
        label: "Charm her into a private dance",
        cost: { gold: 10 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "She raises an eyebrow, then draws the cart curtain behind you. A while later you step out with your pack lighter, since she kept a potion as thanks, and your essence fuller.", soul_delta: 5 },
        on_failure: { text: "She laughs and says her dances are for the festival crowds. She pats your cheek and sends you off.", gold_delta: 10 }
      },
      { label: "Wish her luck", outcome: { text: "You wish her a good festival. She blows you a kiss and goes back to tying her bandages." } }
    ]
  },
  {
    id: "re_global_mercenary_after_hunt",
    title: "The Mercenary After the Hunt",
    text: "A scarred female mercenary sits on a fallen log, wiping monster blood from her blade. She is still riding the high of a hunt and in the mood for company. She looks you up and down and asks if you can keep up with her.",
    choices: [
      {
        label: "Match her in a friendly spar",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You hold your own, and she laughs, breathless. The sparring turns into something warmer behind the treeline. You walk away bruised, grinning, and full of essence.", soul_delta: 5, exp: "small" },
        on_failure: { text: "She pins you in two moves and helps you up, laughing. No harm done, but she\u2019s lost interest." }
      },
      { label: "Sell a Basic Healing Potion", outcome: { text: "You offer her a Basic Healing Potion for her cuts. She tosses you a coin and a nod.", gold_delta: 10, exp: "small" } },
      { label: "Compliment her and move on", outcome: { text: "You praise her work with the blade. She grins and waves you off." } }
    ]
  },
  {
    id: "re_global_silk_tent",
    title: "The Silk Tent",
    text: "A silk tent stands off the road beside a caravan stop. A well-dressed woman at the entrance says her house offers refined company for those with deeper pockets, and that the evening is worth every coin.",
    choices: [
      { label: "Pay for a full evening", cost: { gold: 70 }, outcome: { text: "You hand over a heavy purse and step inside. The lanterns dim, and the hours pass slowly. When you leave at dawn, your essence feels much fuller.", soul_delta: 10 } },
      {
        label: "Negotiate the price",
        cost: { gold: 45 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "She admires your nerve and names a better price. The evening is just as long.", soul_delta: 10 },
        on_failure: { text: "She smiles politely and says the house does not haggle. The offer is closed.", gold_delta: 45 }
      },
      { label: "Walk past", outcome: { text: "You tip your head and keep walking." } }
    ]
  }
]);

// src/content/story/random_events/re_1_early_one_time.js
var EARLY_ONE_TIME_EVENTS = defineEvents({ phase: ["early", "mid"], category: "one_time" }, [
  // ── Soul Essence fillers ──
  {
    id: "re_global_roadside_companion",
    title: "The Roadside Companion",
    exclude: { flags: [{ flag: "filler_companion_met" }] },
    text: "A woman in a faded traveling cloak leans against a tree at the edge of the road. She looks you over with a practiced, easy smile. For a modest fee, she says, she could offer a little company behind the trees, away from the wind and from prying eyes.",
    choices: [
      { label: "Pay her fee", cost: { gold: 25 }, outcome: { text: "You hand over the coins. She takes your hand and leads you into the shade of the trees. When you step back onto the road, the sun has shifted, and your essence feels fuller.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_companion_met" }] } } },
      {
        label: "Haggle the price",
        cost: { gold: 15 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "Your charm earns you a discount and a wink. She leads you into the trees, and you return lighter in coin but fuller in essence.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_companion_met" }] } },
        on_failure: { text: "She laughs and says your pockets are lighter than your words. She returns to her tree, no offense taken.", gold_delta: 15 }
      },
      { label: "Decline politely", outcome: { text: "You tip your head and continue down the road. She shrugs and goes back to waiting." } }
    ]
  },
  {
    id: "re_global_campfire_widow",
    title: "The Campfire Widow",
    exclude: { flags: [{ flag: "filler_widow_met" }] },
    text: "Smoke curls from a small campfire beside a broken-down wagon. A woman in her thirties stirs a pot, her wedding ring hanging from a cord around her neck. Her husband\u2019s grave marker leans against the wagon wheel. She says the nights have been long and quiet since the road took him, and she offers you a seat and a warm meal.",
    choices: [
      {
        label: "Sit and share her meal",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You trade stories until the fire burns low. She reaches for your hand, and the rest of the night passes in quiet warmth. By dawn she is smiling, and your essence feels fuller.", soul_delta: "small", exp: "small", unlocks: { flags: [{ flag: "filler_widow_met" }] } },
        on_failure: { text: "You say the wrong thing about her husband. She goes quiet, and you leave her to the fire with an apology." }
      },
      { label: "Sell her a Basic Recovery Potion", outcome: { text: "You offer a Basic Recovery Potion for her aching back. She pays and thanks you for the kindness.", gold_delta: 8, exp: "small" } },
      { label: "Offer condolences and move on", outcome: { text: "You bow your head and wish her peace. She nods and returns to her pot." } }
    ]
  },
  {
    id: "re_global_stranded_noblewoman",
    title: "The Stranded Noblewoman",
    exclude: { flags: [{ flag: "filler_noblewoman_met" }] },
    text: "A lacquered carriage sits tilted at the roadside, one wheel sunk in a ditch. A noblewoman in a travel gown fans herself beside it, while her coachman is nowhere in sight. She eyes you and your pack, clearly unused to waiting.",
    choices: [
      {
        label: "Flirt while you wait with her",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "Her bored smile turns curious. By the time her coachman returns, her gown is rumpled, her cheeks are flushed, and your essence feels fuller. She presses a coin into your palm with a smirk.", soul_delta: "small", gold_delta: 10, unlocks: { flags: [{ flag: "filler_noblewoman_met" }] } },
        on_failure: { text: "She raises one eyebrow and looks past you as though you were part of the scenery." }
      },
      { label: "Sell a Basic Recovery Potion", outcome: { text: "You offer her a Basic Recovery Potion for the heat. She pays without looking at the price.", gold_delta: 8, exp: "small" } },
      { label: "Bow and move on", outcome: { text: "You bow politely and continue down the road." } }
    ]
  },
  {
    id: "re_global_fortune_teller",
    title: "The Fortune Teller\u2019s Wagon",
    exclude: { flags: [{ flag: "filler_fortune_met" }] },
    text: "A wagon draped in violet cloth sits beside the road, smoke curling from a small brazier. A woman with silver bangles beckons you inside. She says she can read your fortune, and then she pauses, studying you a little too closely.",
    choices: [
      { label: "Pay for a private reading", cost: { gold: 25 }, outcome: { text: "You hand over the coins. The reading turns into whispered words, then closer touches, and then the curtain falls. When you step out, your essence feels fuller. She watches you leave with a thoughtful look.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_fortune_met" }] } } },
      {
        label: "Flirt for a free reading",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "She laughs and waves away the fee. The reading is brief, the evening is not, and you leave with fuller essence.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_fortune_met" }] } },
        on_failure: { text: "She says your future is full of wasted coin and sends you off." }
      },
      { label: "Politely decline", outcome: { text: "You decline and move on. She keeps watching you from the wagon steps." } }
    ]
  },
  // ── Stat event ──
  {
    id: "re_global_stat_ford",
    title: "The Cold Ford",
    exclude: { flags: [{ flag: "stat_ford_done" }] },
    text: "The bridge is out, and snowmelt rushes across the ford, waist-deep and numbing. A ferryman offers a ride for coin, but the water is the quicker way.",
    choices: [
      {
        label: "Wade across",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "The cold bites to the bone, but you push through and climb out shaking and alive. Your body feels tougher for it.", stat_delta: { vit: 1 }, exp: "small", unlocks: { flags: [{ flag: "stat_ford_done" }] } },
        on_failure: { text: "The current drags at your legs and the cold seeps deep. You reach the far bank coughing and chilled.", unlocks: { flags: [{ flag: "stat_ford_done" }] } }
      },
      { label: "Pay the ferryman", cost: { gold: 10 }, outcome: { text: "You hand over a few coins and cross dry." } }
    ]
  }
]);

// src/content/story/random_events/re_1_early_danger.js
var EARLY_DANGER_EVENTS = defineEvents({ phase: ["early", "mid"], category: "danger" }, [
  {
    id: "re_global_bather_waterfall",
    title: "The Bather at the Waterfall",
    text: "A side path off the road leads you toward the sound of crashing water. Through a screen of ferns, you spot a small pool beneath a waterfall, with a woman\u2019s clothes folded on a flat rock. Someone is singing softly behind the falling water.",
    choices: [
      {
        label: "Take a peek",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You part the ferns without a sound. Sunlight turns the spray gold, and she stands waist-deep in the pool, water running down her shoulders as she hums, unaware of you. You watch a moment longer than you should, then slip away unseen.", exp: "small" },
        on_failure: { text: "A twig snaps under your boot. She spins around, and her song turns into a furious shout. She snatches a dagger from her pile of clothes and says she will drag you to the village guard unless you pay for her silence. You hand over your coins and retreat with your ears burning.", gold_delta: -25 }
      },
      { label: "Walk away", outcome: { text: "You decide it isn\u2019t worth the risk and head back to the road. The singing carries on behind you, unbroken." } }
    ]
  },
  {
    id: "re_global_honeytrap",
    title: "The Honeytrap",
    text: "A woman in a low-cut dress waves you down from the roadside, saying her cart is stuck deep in the forest and she needs a strong back. She brushes a strand of hair from her neck and gestures for you to follow. The woods beyond her are far too quiet.",
    choices: [
      {
        label: "Follow her deep into the forest",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "Far from the road, she pushes you against a tree, her dress slipping off one shoulder as her lips find your neck. A twig snaps behind you. You shove her aside and bolt through the brush, the goons shouting and crashing after you, and lose them in the trees, panting but unharmed.", exp: "small" },
        on_failure: { text: "She is still pressed against you when three men step out of the brush. Before you can pull free, they pin your arms, strip your purse, and shove you into the dirt. The woman blows you a kiss as they walk away.", gold_delta: -50 }
      },
      {
        label: "Walk away",
        stat_check: { stat: "int", dc: "hard" },
        on_success: { text: "Her smile is too practiced, and the brush is too quiet. You decline and keep to the road, and behind you the goons slink back into hiding.", exp: "small" },
        on_failure: { text: "You turn to leave, but three men step onto the road and block your path. The woman strolls out behind them, smiling coldly. They take your purse and let you go with a warning.", gold_delta: -50 }
      },
      { label: "Spot the ambush", requires: { flags: ["lore_tollgang_heard"] }, outcome: { text: "The carter\u2019s warning comes back to you. You notice a second set of boot prints beside hers and a glint of steel in the brush. You decline loudly, and the men slink back without a word.", exp: "medium" } }
    ]
  },
  {
    id: "re_global_bandit_toll",
    title: "The Bandit Toll",
    text: 'A fallen tree blocks the road ahead, and a burly bandit stands in front of it with a rusty axe planted across the path. Two others lounge on the bank, grinning. "Pay the toll, merchant, or turn around and find another way."',
    choices: [
      { label: "Pay the toll", cost: { gold: 20 }, outcome: { text: "You count out the coins. The bandit weighs them in his palm and waves you through with a mock bow." } },
      {
        label: "Haggle the toll down",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You argue that a poor merchant makes a poor victim, and that a friendly road brings more travelers to rob later. The bandit laughs, takes a few coins, and lets you pass.", gold_delta: -8 },
        on_failure: { text: "He scowls, unimpressed, and doubles the price for your trouble.", gold_delta: -40 }
      },
      { label: "Call out their trick", requires: { flags: ["lore_tollgang_heard"] }, outcome: { text: "You mention their gang and the woman who lures travelers off the road. The bandit\u2019s grin falters, and he grunts and waves you through without a word.", exp: "small" } }
    ]
  },
  {
    id: "re_global_howling_campfire",
    title: "Howling at the Campfire",
    text: "Night falls as you set up camp beside the road. The fire has barely caught when a long howl rolls across the hills, answered by another, closer. Something out there is circling.",
    choices: [
      { label: "Use a Basic Scent-Masking Potion or Beast-Ward Scroll", cost: { gold: 10 }, outcome: { text: "You splash the potion around the camp, or pin the scroll to a post. The howls drift off, and you sleep peacefully until dawn." } },
      {
        label: "Ignore the howling and sleep",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You pull your cloak tight and doze off. The wolves circle once, find nothing worth the trouble, and leave. You wake rested and untouched.", exp: "small" },
        on_failure: { text: "Snarling jolts you awake. Wolves tear at your pack, and claws rake your leg. You burn a Beast-Ward Scroll in a panic to drive them off, then spend a little essence to close the wounds.", gold_delta: -12, soul_delta: "-small" }
      },
      // Only shows after the Cloverleaf rumor "Howling at Dusk" (lore_howlingatdusk_heard).
      { label: "Pile on the firewood", requires: { flags: ["lore_howlingatdusk_heard"] }, outcome: { text: "The hunters said the howls keep their distance from a big fire. You stack the wood high and keep it roaring, and the wolves circle once before fading into the dark.", exp: "medium" } }
    ]
  },
  {
    id: "re_global_lone_wolf",
    title: "The Lone Wolf",
    text: "For the last mile, you have felt eyes on your back. When you glance behind, a lean grey wolf pads along the treeline, matching your pace and stopping when you stop. It does not growl or rush. It simply waits for you to make a mistake.",
    choices: [
      {
        label: "Face it down",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You turn, plant your feet, and hold its gaze. The wolf\u2019s ears flatten, and after a long moment it slinks back into the trees.", exp: "medium" },
        on_failure: { text: "It sees your hesitation and lunges. Teeth catch your forearm before you drive it off, and you spend a little essence to close the wound.", soul_delta: "-small" }
      },
      {
        label: "Throw it a Basic Scent-Masking Potion",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You smash the potion on the road and step into the brush. The wolf sniffs the spill, loses your trail, and wanders off.", exp: "small" },
        on_failure: { text: "The smell only confuses it for a moment. It bites at your pack, shredding the straps and spilling coins as you run.", gold_delta: -8 }
      },
      {
        label: "Keep walking calmly",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You keep a steady pace and never look back. Near the next bend, the wolf stops and turns away.", exp: "small" },
        on_failure: { text: "Your nerve cracks, and you break into a run. The wolf closes in, and you fight it off with a torn sleeve and a bleeding shoulder, then spend a little essence to heal.", soul_delta: "-small" }
      }
    ]
  }
]);

// src/content/story/random_events/re_2_mid_filler.js
var MID_FILLER_EVENTS = defineEvents({ phase: ["mid", "late"], category: "filler" }, [
  {
    id: "re_travel1_mercenary_campfire",
    title: "The Mercenary Campfire",
    text: "A small fire flickers beside the road, its warm glow spilling across a cluster of sleeping tents. A lone mercenary sits near the flames, slowly running a whetstone along her blade. She glances up as you approach and shifts over, leaving space on the log beside her.",
    choices: [
      {
        label: "Sit with her",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You sit beside her, and the conversation drifts easily from the road to quieter things. As the fire burns low, she leans closer, and the night slips away unnoticed. By dawn, the hunger inside you has settled, and she watches you leave with a soft smile.", soul_delta: 5 },
        on_failure: { text: "Your joke falls flat, and she gives you a long, unimpressed look. The silence stretches until she yawns, and you take the hint." }
      },
      { label: "Sell her squad supplies", outcome: { text: "You keep your voice low and show her your wares. She picks out a few potions and pays quietly, careful not to wake the others.", gold_delta: 15 } },
      { label: "Let her be", outcome: { text: "You nod and continue down the road, the scrape of her whetstone fading behind you." } }
    ]
  },
  {
    id: "re_travel1_goldcrest_caravan_halt",
    title: "The Goldcrest Caravan Halt",
    text: "Dusk settles over the road as you reach a field where a line of wagons has stopped for the night, a gold-crested banner hanging above the cookfire. A few guards wander over with pouches in hand. Their master stocked nothing for the journey, and the next town is still days away.",
    choices: [
      { label: "Sell what they need", outcome: { text: "You hand over a few Basic potions and scrolls. The guards grumble about the prices, but they pay and head back to the fire.", gold_delta: 20 } },
      {
        label: "Pitch a bulk deal",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You point out that one wounded guard costs more than a full pack of potions. They pool their coins and clear out half your stock.", gold_delta: 65 },
        on_failure: { text: "They laugh and say they\u2019ll take their chances on the road. One of them buys a single Basic potion anyway.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_travel1_adventurers_roadside_camp",
    title: "The Adventurers\u2019 Roadside Camp",
    text: "A weary adventuring party has made camp beside the road, packs scattered around a low fire. One of them is wrapping a bandaged arm while another sleeps against a tree. The leader notices your pack and looks up hopefully.",
    choices: [
      { label: "Sell them potions", outcome: { text: "You tend to the wounded and collect payment from their shared purse. The leader thanks you before you go.", gold_delta: 35 } },
      {
        label: "Offer a Healing Bundle",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You suggest two Basic Healing Potions and two Basic Antidotes for the road ahead. They talk it over quietly, then pool every coin they have.", gold_delta: 40 },
        on_failure: { text: "They decide to rest it off and keep their coins. You leave them to their sleep." }
      }
    ]
  },
  {
    id: "re_travel1_wandering_peddler",
    title: "The Wandering Peddler",
    text: "Off-key humming drifts around the bend, and a thin peddler appears with a pack nearly as big as he is. He sits on a roadside log and pats the space beside him like you\u2019re old friends.",
    choices: [
      { label: "Swap goods", outcome: { text: "You trade a few items at an even rate. Both of you walk away satisfied.", gold_delta: 12 } },
      {
        label: "Search his pack for a bargain",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "Beneath the chipped crockery, you spot a scroll he doesn\u2019t know the worth of. You trade for it and sell it further down the road.", gold_delta: 30 },
        on_failure: { text: "The shiny trinket you picked turns out to be painted tin. He pats your shoulder sympathetically.", gold_delta: -10 }
      },
      { label: "Wish him luck", outcome: { text: "You wave goodbye, and his humming follows you for a long while." } }
    ]
  },
  {
    id: "re_travel1_night_watch",
    title: "The Night Watch",
    text: "Beyond the circle of sleeping wagons, a young driver sits wrapped in a blanket, watching the stars. The camp is quiet except for the crackle of the dying fire. She notices you at the edge of the light and gives you a tired smile.",
    choices: [
      {
        label: "Keep her company",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You sit beside her, and the talk comes easily under the open sky. She shares her blanket as the night grows colder, and by the time the camp stirs, the hunger inside you has quieted.", soul_delta: 5 },
        on_failure: { text: "You talk a little too much, and she grows quiet. When her relief arrives, she thanks you and heads to bed." }
      },
      { label: "Sell her a Stamina Potion", outcome: { text: "She looks relieved as you hand it over. She pays without haggling and drinks half of it on the spot.", gold_delta: 10 } },
      { label: "Leave her to the quiet", outcome: { text: "You nod and walk back into the dark, leaving her alone with the stars." } }
    ]
  },
  {
    id: "re_travel1_couriers_ankle",
    title: "The Courier\u2019s Ankle",
    text: "A young courier sits on a milestone beside the road, one boot off and her ankle swollen. A sealed satchel rests in her lap, and she keeps glancing at the sinking sun. She is already late.",
    choices: [
      { label: "Sell her a Recovery Potion", outcome: { text: "She drinks it and tests her ankle with a wince, then a grin. She pays and jogs off down the road.", gold_delta: 8 } },
      {
        label: "Bind the ankle and offer a Standard Potion",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "Your hands work quickly, and she is back on her feet within minutes. Grateful for the speed, she pays extra.", gold_delta: 30 },
        on_failure: { text: "The wrap slips, and she winces. She takes a Basic potion and finishes the job herself.", gold_delta: 8 }
      },
      { label: "Wish her luck", outcome: { text: "She waves you off, jaw tight, and you continue down the road." } }
    ]
  },
  {
    id: "re_travel1_fortune_tellers_wagon",
    title: "The Fortune Teller\u2019s Wagon",
    text: 'A painted wagon sits at the side of the road, strings of beads clicking in the breeze. A woman in layered scarves leans on the step and studies you for a long moment. "You\u2019re carrying more than that pack," she says. "Come, let me see."',
    choices: [
      {
        label: "Let her read your palm",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "She goes quiet, then smiles and tells you something uncomfortably close to the truth. Pleased with your nerve, she presses a few coins into your hand.", gold_delta: 10 },
        on_failure: { text: "She reads you for a long while, finds nothing, and charges you anyway.", gold_delta: -8 }
      },
      {
        label: "Trade a scroll for a charm",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You notice real silver beneath the paint and haggle a fair swap. You sell the charm later for a good price.", gold_delta: 30 },
        on_failure: { text: "The charm turns out to be painted lead. She shrugs, her scarves rustling.", gold_delta: -10 }
      },
      { label: "Walk on", outcome: { text: '"Pity," she calls after you, and the beads keep clicking until the wagon is out of sight.' } }
    ]
  }
]);

// src/content/story/random_events/re_2_mid_one_time.js
var MID_ONE_TIME_EVENTS = defineEvents({ phase: ["mid", "late"], category: "one_time" }, [
  {
    // The Greater Healing Potion (90 g) and Standard (30 g) are taken as gold costs. A failed attempt gives only a Basic
    // potion (10 g), so the 30 g cost is refunded down to 10 g.
    id: "re_travel1_party_healer",
    title: "The Party\u2019s Healer",
    exclude: { flags: [{ flag: "filler_partyhealer_met" }] },
    text: "Another adventuring party rests beside the road, their fire burning low. Their healer waits until the others drift off to their bedrolls, then walks over with her empty vials clinking at her belt. Her purse hangs flat at her side. She asks about the Greater Healing Potion in your pack, her voice low. Her friend needs it, and she has no coin to pay.",
    choices: [
      { label: "Accept what she offers", cost: { gold: 90 }, outcome: { text: "You hand her the potion, and she takes your hand with trembling relief. She leads you past the firelight, into the quiet between the trees. By the time the camp stirs, she is back at her friend\u2019s side, and the hunger inside you has settled.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_partyhealer_met" }] } } },
      {
        label: "Name a fairer price",
        cost: { gold: 30 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You offer a Standard potion instead. She hesitates, then lets out a surprised laugh and takes your hand. You leave before dawn with the hunger eased.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_partyhealer_met" }] } },
        on_failure: { text: "She suddenly looks unsure and says she shouldn\u2019t have asked. She takes a Basic potion for her friend and returns to camp.", gold_delta: 20, unlocks: { flags: [{ flag: "filler_partyhealer_met" }] } }
      },
      { label: "Decline kindly", outcome: { text: "You tell her it isn\u2019t necessary and hand her a Basic potion on credit. She thanks you quietly and returns to her friend." } }
    ]
  },
  {
    id: "re_travel1_roadside_hot_spring",
    title: "The Roadside Hot Spring",
    exclude: { flags: [{ flag: "filler_hotspring_met" }] },
    text: 'Steam drifts between the pines, and the smell of warm minerals leads you off the road to a small pool tucked into the rocks. A lantern hangs above the water, where a woman soaks up to her shoulders. She notices you and smiles. "It\u2019s free, peddler. The company\u2019s extra."',
    choices: [
      {
        label: "Join her in the water",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "The warmth loosens your tongue, and hers. The lantern burns low before either of you notices. You leave at first light, relaxed, with the hunger quiet inside you.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_hotspring_met" }] } },
        on_failure: { text: "You stumble over your words, and she laughs gently. You soak in comfortable silence until the water cools.", unlocks: { flags: [{ flag: "filler_hotspring_met" }] } }
      },
      { label: "Sell her a Recovery Potion", outcome: { text: "She sighs happily at the bottle and pays you from a pouch resting on the rocks.", gold_delta: 8 } },
      { label: "Leave her to her soak", outcome: { text: "You back away quietly, the steam closing behind you." } }
    ]
  },
  {
    id: "re_travel1_caravan_cook",
    title: "The Caravan Cook",
    exclude: { flags: [{ flag: "filler_caravancook_met" }] },
    text: "At the tail end of a halted caravan, a broad-shouldered cook scrapes the last of the stew into a pot while the drivers snore beneath their wagons. The others say she buried her husband two winters ago and hasn\u2019t stopped working since. She glances at your pack, then at the empty space on her bench, and keeps stirring.",
    choices: [
      {
        label: "Help her clean up",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You dry bowls while she talks, and the talk drifts from the road to the quiet years behind her. When the last lantern gutters, she takes your hand and leads you behind the wagon, where the night passes warm and unhurried. You leave before the caravan wakes, the hunger dulled to a murmur.", soul_delta: "small", unlocks: { flags: [{ flag: "filler_caravancook_met" }] } },
        on_failure: { text: "You say the wrong thing about her late husband, and her face closes. She hands you a bowl of stew and turns back to her pot.", unlocks: { flags: [{ flag: "filler_caravancook_met" }] } }
      },
      { label: "Sell her a Preservation Scroll", outcome: { text: "She turns the scroll over, clearly impressed, and buys two for the long road ahead.", gold_delta: 16 } },
      { label: "Take a bowl and move on", outcome: { text: "The stew is better than a caravan has any right to serve. You finish it on the road." } }
    ]
  },
  // ── Stat events ──
  {
    id: "re_travel1_stat_stuck_wagon",
    title: "The Stuck Wagon",
    exclude: { flags: [{ flag: "stat_stuckwagon_done" }] },
    text: "A merchant\u2019s wagon sits axle-deep in a muddy rut, and the driver is arguing with a mule that refuses to pull. He spots you and waves you over, asking if you can lend a shoulder.",
    choices: [
      {
        label: "Push the wagon free",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You brace against the wood and heave until the wheels groan and pop loose. The driver whoops, and your arms ache with a satisfying strength.", stat_delta: { str: 1 }, exp: "small", unlocks: { flags: [{ flag: "stat_stuckwagon_done" }] } },
        on_failure: { text: "The wagon refuses to budge, and something twinges in your back. You limp away as he finds another way.", unlocks: { flags: [{ flag: "stat_stuckwagon_done" }] } }
      },
      { label: "Wish him luck", outcome: { text: "You shrug and keep walking, his grumbling carrying down the road behind you." } }
    ]
  },
  {
    id: "re_travel1_stat_roadside_riddler",
    title: "The Roadside Riddler",
    exclude: { flags: [{ flag: "stat_riddler_done" }] },
    text: 'An old woman sits behind a crooked table of dried herbs, a wooden board of carved pegs resting between you. "Beat my game and I\u2019ll pay you for the trouble," she says. "Lose, and you buy a bundle of weeds."',
    choices: [
      {
        label: "Play her game",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "After three tries, the pegs click into place. She cackles and hands over your winnings, and the pattern stays sharp in your mind.", stat_delta: { int: 1 }, gold_delta: 10, exp: "small", unlocks: { flags: [{ flag: "stat_riddler_done" }] } },
        on_failure: { text: "You stare at the board until your head throbs. She sells you a bundle of weeds with a smirk.", gold_delta: -8, unlocks: { flags: [{ flag: "stat_riddler_done" }] } }
      },
      { label: "Decline politely", outcome: { text: "You wave her off, and she shrugs and returns to her pegs." } }
    ]
  },
  {
    id: "re_travel1_stat_pilgrims_bundle",
    title: "The Pilgrim\u2019s Bundle",
    exclude: { flags: [{ flag: "stat_pilgrim_done" }] },
    text: "At the foot of a long hill, an old pilgrim stands bent beneath a bundle of offerings meant for the shrine at the top. His knees tremble, but he seems too proud to ask for help.",
    choices: [
      {
        label: "Carry it up for him",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "The slope is steep, but you keep a steady pace and set the bundle down at the shrine. He blesses you with trembling hands, and your lungs feel wider on the way down.", stat_delta: { vit: 1 }, gold_delta: 10, exp: "small", unlocks: { flags: [{ flag: "stat_pilgrim_done" }] } },
        on_failure: { text: "Halfway up, your legs give out. You rest on the slope, wheezing, until he takes the bundle back himself.", unlocks: { flags: [{ flag: "stat_pilgrim_done" }] } }
      },
      { label: "Sell him a Stamina Potion", outcome: { text: "He drinks it, straightens, and takes the hill with firm steps. He pays with a grateful smile.", gold_delta: 10, unlocks: { flags: [{ flag: "stat_pilgrim_done" }] } } }
    ]
  }
]);

// src/content/story/random_events/re_2_mid_danger.js
var MID_DANGER_EVENTS = defineEvents({ phase: ["mid", "late"], category: "danger" }, [
  {
    id: "re_global_woman_by_tree",
    title: "The Woman by the Tree",
    text: "At a bend in the road, a woman in a pale cloak leans against an old oak, smiling as though she has been expecting you. She says the road is lonely at night, and for a few coins she could make it less so.",
    choices: [
      {
        label: "Offer gold for a night",
        cost: { gold: 15 },
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "Something about her feels right, and you accept. Her cloak slips from her shoulders as she draws you into the shade, her hands warm against your skin and her breath soft at your ear. The night stretches long and unhurried beneath the oak, and by dawn you leave with the hunger settled.", soul_delta: 5 },
        on_failure: { text: "Her smile stretches too wide, and her skin splits into pale tendrils. You tear free, bleeding, and use a Standard Healing Potion to close the wounds.", gold_delta: -15 }
      },
      { label: "Walk away", outcome: { text: "You keep walking without looking back. Behind you, something wet slides into the roots." } },
      { label: "Check her shadow", requires: { flags: ["lore_palewoman_heard"] }, outcome: { text: "The drovers\u2019 story comes back to you, and you glance down at her feet. Her shadow stretches the wrong way. You step back before she can move, and the mimic sinks into the roots with a hiss.", exp: "medium" } }
    ]
  },
  {
    id: "re_global_bather_stream",
    title: "The Bather at the Stream",
    text: "A shortcut through the forest leads you past a stand of willows, where the soft splash of water carries on the breeze. A woman bathes in a clear stream beyond them, her clothes folded neatly on a rock. She notices you and smiles, unbothered, as though she has been waiting for company.",
    choices: [
      {
        label: "Get closer",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "She laughs and draws you into the water. The current is cold, but she is not. Her wet skin presses against yours, her fingers trail down your chest, and the world narrows to heat, breath, and the sound of the stream. By dusk you climb out, limbs heavy and grinning, with the hunger quiet inside you.", soul_delta: 5 },
        on_failure: { text: "Her smile stretches, and her body melts into pale gel. The mimic wraps around your legs and drags you toward the water. You tear free with bruised ribs and a scraped arm, then drink a Basic Healing Potion to recover.", gold_delta: -10 }
      },
      { label: "Walk away", outcome: { text: "You back away quietly and rejoin the road. The splashing follows you for a while, then stops." } },
      { label: "Look for her footprints", requires: { flags: ["lore_palewoman_heard"] }, outcome: { text: 'The drovers\u2019 tale comes back to you. No tracks lead to the water, and the folded clothes are only a lump of gel. You toss a stone, and the "woman" melts into the stream.', exp: "medium" } }
    ]
  },
  {
    id: "re_global_wayshrine_of_astrae",
    title: "The Wayshrine of Astrae",
    gate: { flags: [{ flag: "lore_wayshrine_heard" }] },
    text: "A small stone shrine stands at the crossroads, its offering bowl ringed with faintly glowing runes. As you draw near, the runes pulse, and your borrowed skin prickles as if something is noticing what lies beneath it.",
    choices: [
      { label: "Leave an offering", cost: { gold: 10 }, outcome: { text: "You drop a few coins into the bowl, and the runes dim. A strange, quiet calm settles over you as you walk on." } },
      {
        label: "Walk through the ward",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You grit your teeth and push through the pulsing light. It scrapes at you, but your hold on the host body holds, and the glow fades behind you.", exp: "small" },
        on_failure: { text: "The runes flare white-hot and burn at your core. You stagger out, drained, as a thin thread of essence is pulled from you into the stone.", soul_delta: "-small" }
      },
      { label: "Take the long way around", outcome: { text: "You circle the shrine through the brush, losing a little time but nothing else." } }
    ]
  },
  {
    id: "re_global_wisp_lights",
    title: "The Wisp Lights",
    gate: { flags: [{ flag: "lore_wisps_heard" }] },
    text: "At dusk, soft blue lights drift between the trees, bobbing like lanterns. They hum in a low, sweet tone that seems to call you off the road, and something in you leans toward them, hungry.",
    choices: [
      {
        label: "Follow the lights",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You notice the lights flinch whenever you look away. You hold back and feed on the stray glow instead, and the wisps scatter, dimmer than before.", soul_delta: 5, exp: "small" },
        on_failure: { text: "You wander until the humming fills your head. The wisps cling to you and pull at your essence before you tear loose, hollow and shaking.", soul_delta: "-medium" }
      },
      { label: "Block them with a Basic Light Scroll", outcome: { text: "You read the scroll, and the bright flash sends the wisps scattering into the dark. You walk on with your essence intact.", exp: "small" } },
      { label: "Walk away", outcome: { text: "You turn your back on the humming and keep to the road. It follows you for a while, then fades." } }
    ]
  },
  {
    id: "re_global_abandoned_inn_woman",
    title: "The Woman at the Abandoned Inn",
    text: "A roofless inn stands off the road, one window glowing with candlelight. A woman in a thin red robe leans in the doorway, her eyes dark and her smile slow. She says the night is cold and the bed is warm, and she asks for nothing but company.",
    choices: [
      {
        label: "Accept her invitation",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "She pulls you inside, her lips at your throat and her hands sliding under your shirt. Halfway through, you feel her start to feed, and you turn it around and drink from her instead. She gasps, startled, then flees into the night, leaving you full.", soul_delta: 10, exp: "small" },
        on_failure: { text: "Her kiss is sweet and her touch is heavy, and your thoughts dissolve into warmth. You wake at dawn on cold floorboards, hollow and shaking, with the inn gone.", soul_delta: "-medium" }
      },
      { label: "Walk away", outcome: { text: "You turn from the candlelight and keep to the road. Her laughter drifts after you for a while, then stops." } },
      { label: "Look for the red robe\u2019s hem", requires: { flags: ["lore_redlantern_heard"] }, outcome: { text: "The guard\u2019s story comes back to you. You spot the candle burning without a wick and name her for what she is. She hisses, her glamour slips, and she vanishes into the dark.", exp: "medium" } }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/re_discovery.js
var CLOVERLEAF_DISCOVERY = defineEvents({ category: "discovery", discovers: "cloverleaf" }, [
  {
    id: "re_cloverleaf_discovery",
    title: "The Cloverleaf Village",
    text: "The dirt road narrows as you approach a small rural village, nestled between open farmland and dense woodland.\n\nA weathered wooden sign beside the road reads: Cloverleaf Village.\n\nPast the busy lumberyard and wooden storefronts, novice adventurers gather outside the local tavern, pooling coins and inspecting gear before venturing into the nearby forest.",
    choices: [
      { label: "Enter the village", outcome: { text: "You enter Cloverleaf Village, opening the opportunity to trade with its residents and passing adventurers.", exp: "small", unlocks: { flags: [{ flag: "vil_cloverleaf_enter" }] } } },
      { label: "Avoid the village", outcome: { text: "The sight of so many armed adventurers makes you uneasy. Your instincts urge you to avoid drawing attention, so you leave the village behind and continue along the road.", unlocks: { flags: [{ flag: "vil_cloverleaf_deny" }] } } },
      { label: "Keep traveling", outcome: { text: "You decide not to stop and continue along the road.", unlocks: { flags: [{ flag: "vil_cloverleaf_deny" }] } } }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/re_filler.js
var CLOVERLEAF_FILLER = defineEvents({ location: "cloverleaf", category: "filler" }, [
  // ═══ MARKETPLACE / VILLAGE SQUARE ═══
  {
    id: "re_cloverleaf_haggling_merchant",
    title: "The Haggling Traveling Merchant",
    text: "A traveling merchant approaches you, interested in buying a bulk supply of Basic Light Scrolls. However, he insists on a wholesale discount.",
    choices: [
      { label: "Accept His Offer", outcome: { text: "You agree to his price and sell him eight Basic Light Scrolls at a discount.", gold_delta: 43, exp: "small" } },
      {
        label: "Negotiate a Better Price",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince him the scrolls are worth full price and then some. He pays up for all eight.", gold_delta: 72, exp: "small" },
        on_failure: { text: "He scoffs at your price and goes looking for cheaper supplies elsewhere." }
      }
    ]
  },
  {
    id: "re_cloverleaf_livestock_protection",
    title: "Livestock Protection",
    text: "A local farmer approaches you, worried about monsters prowling near his farm. He asks if you have anything to keep his livestock safe.",
    choices: [
      { label: "Sell a Basic Beast-Ward Scroll", outcome: { text: "You sell him a Basic Beast-Ward Scroll. Relieved, he thanks you and returns to his farm.", gold_delta: 12, exp: "small" } },
      {
        label: "Recommend a Scent-Masking Potion",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You explain how masking the livestock\u2019s scent keeps monsters from finding them. Convinced, he buys two Basic Beast-Ward Scrolls and two Basic Scent-Masking Potions.", gold_delta: 36, exp: "medium" },
        on_failure: { text: "Your explanation only confuses him. He buys a single Basic Beast-Ward Scroll and decides his pitchfork will do the rest.", gold_delta: 12 }
      }
    ]
  },
  {
    id: "re_cloverleaf_venomous_scratch",
    title: "Venomous Scratch",
    text: "A hunter approaches you, clutching a swollen and discolored arm. He explains that he was bitten by a Venomfang Spider and urgently asks if you have an Antidote.",
    choices: [
      { label: "Sell a Basic Antidote", outcome: { text: "You hand him a Basic Antidote. He drinks it immediately before paying you.", gold_delta: 10, exp: "small" } },
      {
        label: "Offer to Treat the Wound",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You quickly clean the wound and apply a Standard Antidote, strong enough for a Venomfang bite. Impressed by your skill, the hunter pays well and adds a tip.", gold_delta: 35, exp: "small" },
        on_failure: { text: "You mishandle the treatment and spill some of the Standard Antidote. The hunter reluctantly pays you for a Basic Antidote instead.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_cloverleaf_worried_mother",
    title: "A Worried Mother",
    text: "A woman hurries through the market stalls, glancing at each vendor until she spots your pack. Her child has come down with a fever, and she asks if you have anything affordable to bring it down.",
    choices: [
      { label: "Sell a Basic Recovery Potion", outcome: { text: "You hand her a Basic Recovery Potion. She pays quickly, thanks you, and hurries home.", gold_delta: 8, exp: "small" } },
      {
        label: "Ask About the Symptoms",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You ask a few questions and recommend a Standard Recovery Potion suited to her child\u2019s condition. Relieved, she pays well and buys a Basic spare for later.", gold_delta: 30, exp: "medium" },
        on_failure: { text: "Your questions only worry her more. She buys a Basic Recovery Potion and hurries off.", gold_delta: 8 }
      }
    ]
  },
  {
    id: "re_cloverleaf_traveling_peddler",
    title: "The Traveling Peddler",
    text: "A fellow peddler sets up a small stall beside the market square, his cart crammed with odd goods from the road. He eyes your pack with a knowing grin and offers to swap a few wares, each of you hoping to come out ahead.",
    choices: [
      { label: "Make a Fair Swap", outcome: { text: "You trade a few items at an even rate. Both of you walk away satisfied.", gold_delta: 10, exp: "small" } },
      {
        label: "Spot the Best Deal",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You pick out the most valuable item in his cart and trade for it at a bargain. He laughs and tips his hat.", gold_delta: 30, exp: "medium" },
        on_failure: { text: "You trade for a flashy item that turns out to be worth less than it looked. You lose a little coin.", gold_delta: -10 }
      }
    ]
  },
  // ═══ TAVERN & INN ═══
  {
    id: "re_cloverleaf_drunkards_challenge",
    title: "The Drunkard\u2019s Challenge",
    text: "A village drunkard loudly boasts about his drinking tolerance, challenging anyone in the tavern to a drinking contest. He promises a handful of gold to anyone who can outdrink him.",
    choices: [
      {
        label: "Accept the Challenge",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You manage to outdrink the drunkard. Surprised by your tolerance, he reluctantly hands over the promised gold.", gold_delta: 30, exp: "medium" },
        on_failure: { text: "You struggle to keep up and eventually surrender. The drunkard bursts into laughter, keeping his gold." }
      },
      { label: "Ignore the Challenge", outcome: { text: "You pay no attention to his boasting and continue with your business." } }
    ]
  },
  {
    id: "re_cloverleaf_arm_wrestling",
    title: "The Arm Wrestling Challenge",
    text: "A burly adventurer challenges anyone in the tavern to an arm-wrestling match, offering gold to anyone willing to test their strength.",
    choices: [
      {
        label: "Accept the Challenge",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You overpower the adventurer and win the match. He reluctantly hands over the promised gold.", gold_delta: 30, exp: "medium" },
        on_failure: { text: "The adventurer forces your arm onto the table and claims his victory.", gold_delta: -10 }
      },
      { label: "Ignore the Challenge", outcome: { text: "You ignore the challenge and continue with your business." } }
    ]
  },
  {
    id: "re_cloverleaf_game_of_dice",
    title: "A Game of Dice",
    text: "A group of adventurers invites you to join their dice game. Each player wagers gold, with the winner taking the pot.",
    choices: [
      {
        label: "Join the Game",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You roll a winning combination and claim the pot.", gold_delta: 30, exp: "small" },
        on_failure: { text: "You lose the round and surrender your wager.", gold_delta: -10 }
      },
      { label: "Decline the Invitation", outcome: { text: "You politely decline and leave them to their game." } }
    ]
  },
  {
    id: "re_cloverleaf_tavern_regular",
    title: "The Tavern Regular",
    text: "A village woman slips into the tavern after a long day, rubbing her tired shoulders. She mentions she\u2019s been on her feet since dawn and asks if you have anything to help her unwind and recover.",
    choices: [
      { label: "Sell a Basic Recovery Potion", outcome: { text: "You hand her a Basic Recovery Potion. She pays, thanks you, and takes a seat near the hearth.", gold_delta: 8, exp: "small" } },
      {
        label: "Recommend a Standard Recovery Potion",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You explain that the Standard Recovery Potion will ease her aches and help her sleep through the night. She smiles, pays the higher price, and promises to recommend you to her friends.", gold_delta: 25, exp: "small" },
        on_failure: { text: "She says she\u2019d rather save her coins for a warm meal, but takes a Basic Recovery Potion anyway.", gold_delta: 8 }
      }
    ]
  },
  {
    id: "re_cloverleaf_pennias_order",
    title: "Pennia\u2019s Order",
    text: "Pennia waves you over from behind the counter, wiping a mug as she talks. Business has been loud lately, and she\u2019s running low on Recovery Potions for her rowdier customers, the ones who need to be on their feet by morning. She asks if you can restock her shelf.",
    choices: [
      { label: "Sell a Small Batch", outcome: { text: "You hand over three Basic Recovery Potions. Pennia pays, tucks them under the counter, and slips you a bit of gossip.", gold_delta: 24, exp: "small" } },
      {
        label: "Offer a Bulk Deal",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You pitch a discount on a larger order. Pennia grins, drives a hard bargain, and still takes eight Basic Recovery Potions.", gold_delta: 58, exp: "small" },
        on_failure: { text: "She decides her current stock will last a little longer and sends you off with a laugh." }
      }
    ]
  },
  {
    // Needs the one-time The Farmer's Wife (re_one_time.js) to have been met; ends when you tell her to stop.
    // Soul on a repeatable event is a raw number (5), so it does not scale with progression.
    id: "re_cloverleaf_farmers_wife_midnight",
    title: "The Farmer\u2019s Wife: Midnight Visit",
    gate: { flags: [{ flag: "vil_farmerwife_met" }] },
    exclude: { flags: [{ flag: "vil_farmerwife_ended" }] },
    text: 'A faint lantern glows in the barn behind the farmhouse. The farmer\u2019s wife waits at the door, her shawl pulled tight. Behind her, through the open window, you can hear her husband\u2019s heavy snoring. "He\u2019s home, but he\u2019s dead to the world," she whispers. "Quiet, now."',
    choices: [
      {
        label: "Slip into the barn quietly",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You move soft and slow, and the snoring never changes. The night passes in hushed warmth, and you leave before the roosters stir, fuller in essence.", soul_delta: 5 },
        on_failure: { text: "A floorboard creaks and the snoring stops. You slip into the dark and she snuffs the lantern. Nothing happens, but it was close." }
      },
      { label: "Give her a Basic Recovery Potion for her husband", cost: { gold: 8 }, outcome: { text: "You tell her it will help his aching back sleep deeper. She nods, slips it into his evening drink, and returns with a small smile. The night is unhurried, and you leave with fuller essence.", soul_delta: 5 } },
      { label: "Tell her it\u2019s best to stop", outcome: { text: "You say this needs to end, and she nods, sad but relieved. She closes the door softly.", unlocks: { flags: [{ flag: "vil_farmerwife_ended" }] } } }
    ]
  },
  // ═══ ADVENTURER GUILD ═══
  {
    id: "re_cloverleaf_rookies_first_hunt",
    title: "A Rookie\u2019s First Hunt",
    text: "A party of novice adventurers approaches you, asking if you have any Healing Potions for their first hunt in the nearby forest.",
    choices: [
      { label: "Sell Basic Healing Potions", outcome: { text: "You sell them two Basic Healing Potions at the usual price.", gold_delta: 20, exp: "small" } },
      {
        label: "Haggle for a Better Price",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince them the potions are worth a little extra, and they pool their coins to pay it.", gold_delta: 30, exp: "small" },
        on_failure: { text: "They refuse your price and decide not to buy anything." }
      }
    ]
  },
  {
    id: "re_cloverleaf_lone_adventurer",
    title: "A Lone Adventurer",
    text: "A lone adventurer approaches you, asking if you have any Healing Potions before heading into the nearby forest.",
    choices: [
      { label: "Sell a Basic Healing Potion", outcome: { text: "You sell him a Basic Healing Potion. He thanks you and prepares for his journey.", gold_delta: 10, exp: "small" } },
      {
        label: "Recommend a Mana Potion",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince him that a Standard Mana Potion alongside his Healing Potion is worth the extra cost. He buys both.", gold_delta: 45, exp: "small" },
        on_failure: { text: "He declines the extra purchase, saying he needs to save his coins. He buys only the Basic Healing Potion.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_cloverleaf_tracking_supplies",
    title: "Tracking Supplies",
    text: "A party of novice adventurers studies a fresh quest slip near the guild board. The job sends them into the forest to track down a missing animal. They ask if you have anything to help them follow its trail.",
    choices: [
      { label: "Sell a Basic Tracking Scroll", outcome: { text: "You sell them a Basic Tracking Scroll. They pay and head for the forest.", gold_delta: 10, exp: "small" } },
      {
        label: "Explain How to Use It",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You show them how to read the scroll\u2019s trail. Impressed, they upgrade to a Standard Tracking Scroll and buy a Basic spare for the next quest.", gold_delta: 34, exp: "medium" },
        on_failure: { text: "Your explanation confuses them. They buy a single Basic Tracking Scroll and figure the rest out in the forest.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_cloverleaf_back_from_forest",
    title: "Back From the Forest",
    text: "A tired party of adventurers drags themselves through the guild doors, muddy and bruised from a day in the forest. They drop onto a bench and ask if you have anything to patch themselves up before the next hunt.",
    choices: [
      { label: "Sell Basic Recovery Potions", outcome: { text: "You hand out three Basic Recovery Potions. They pay, drink up, and sigh with relief.", gold_delta: 24, exp: "small" } },
      {
        label: "Offer a Healing Bundle",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You pitch a bundle of two Basic Healing Potions and two Basic Antidotes for the next trip. They agree, pooling their coins.", gold_delta: 36, exp: "small" },
        on_failure: { text: "They decide to rest it off and keep their coins." }
      }
    ]
  },
  {
    id: "re_cloverleaf_guild_restock",
    title: "The Guild Restock",
    text: "The guild receptionist waves you over from behind the front desk, frowning at a nearly empty potion shelf. With the next merchant caravan still months away and rookies emptying her stock every day, she asks if you can spare some potions.",
    choices: [
      { label: "Sell a Small Restock", outcome: { text: "You hand over two Basic Healing Potions. She pays, stacks them neatly on the shelf, and thanks you.", gold_delta: 20, exp: "small" } },
      {
        label: "Offer a Bulk Deal",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You pitch a discount on a larger order. She checks her ledger, agrees, and buys three Basic Healing Potions and two Basic Mana Potions.", gold_delta: 54, exp: "small" },
        on_failure: { text: "She says the guild budget can\u2019t stretch that far and buys only two Basic Healing Potions.", gold_delta: 20 }
      }
    ]
  },
  // ═══ LUMBERYARD ═══
  {
    id: "re_cloverleaf_injured_woodcutter",
    title: "An Injured Woodcutter",
    text: "An injured woodcutter approaches you, bleeding from a deep gash after being attacked by a forest beast. He asks if you have a Healing Potion.",
    choices: [
      { label: "Sell a Standard Healing Potion", outcome: { text: "A wound this deep needs more than a Basic potion. You sell him a Standard Healing Potion.", gold_delta: 30, exp: "small" } },
      {
        label: "Haggle for a Better Price",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince him the potion is worth a little extra, and he pays it without complaint.", gold_delta: 45, exp: "small" },
        on_failure: { text: "He refuses your price and decides to stumble to the village healer instead." }
      }
    ]
  },
  {
    id: "re_cloverleaf_woodcutters_sap_stain",
    title: "The Woodcutter\u2019s Sap Stain",
    text: "A burly woodcutter approaches you, wiping pine sap from his hands. He asks if you carry anything to soothe sore muscles after a long shift in the woods.",
    choices: [
      { label: "Sell a Basic Recovery Potion", outcome: { text: "You offer him an affordable Basic Recovery Potion. He pays for the bottle and goes on his way.", gold_delta: 8, exp: "small" } },
      {
        label: "Upsell a Standard Recovery Potion",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince him a Standard Recovery Potion will leave him fresh for tomorrow\u2019s shift. He gladly pays for the bottle.", gold_delta: 25, exp: "small" },
        on_failure: { text: "He laughs off the higher price, but still buys the Basic Recovery Potion.", gold_delta: 8 }
      }
    ]
  },
  {
    id: "re_cloverleaf_helping_hand",
    title: "A Helping Hand",
    text: "An elderly woman struggles to carry a pile of firewood near the lumberyard. Noticing you nearby, she asks if you could help bring it to her home.",
    choices: [
      {
        label: "Help Carry the Firewood",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You carry the firewood to her home with little trouble. Grateful for your help, she rewards you.", gold_delta: 10, exp: "small" },
        on_failure: { text: "The pile proves heavier than expected. After struggling with it for a while, you give up. The woman thanks you for trying." }
      },
      { label: "Politely Decline", outcome: { text: "You politely decline and continue with your business." } }
    ]
  },
  {
    id: "re_cloverleaf_overworked_carter",
    title: "The Overworked Carter",
    text: "A carter slumps beside his cart, piled high with fresh-cut logs. He has been hauling since dawn, and his arms are shaking. He asks if you have anything to keep him on his feet for the rest of the day.",
    choices: [
      { label: "Sell a Basic Stamina Potion", outcome: { text: "You hand him a Basic Stamina Potion. He downs it, pays, and gets back to work.", gold_delta: 10, exp: "small" } },
      {
        label: "Upsell a Standard Stamina Potion",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You convince him a Standard Stamina Potion will carry him through tomorrow too. He pays the higher price without complaint.", gold_delta: 30, exp: "small" },
        on_failure: { text: "He grumbles about the price and takes the Basic Stamina Potion instead.", gold_delta: 10 }
      }
    ]
  },
  {
    id: "re_cloverleaf_hunters_supplies",
    title: "The Hunter\u2019s Supplies",
    text: "A forest hunter stops by the lumberyard, adjusting his pack before heading back into the trees. He asks if you have any Scent-Masking Potions to keep him hidden from nearby beasts.",
    choices: [
      { label: "Sell a Basic Scent-Masking Potion", outcome: { text: "You sell him a Basic Scent-Masking Potion. He tucks it into his pack and heads for the treeline.", gold_delta: 8, exp: "small" } },
      {
        label: "Recommend a Bundle",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You explain how a Basic Beast-Ward Scroll covers what the potion can\u2019t. Convinced, he upgrades to a Standard Scent-Masking Potion and buys the scroll too.", gold_delta: 31, exp: "medium" },
        on_failure: { text: "Your explanation loses him halfway through. He buys only the Basic Scent-Masking Potion and leaves.", gold_delta: 8 }
      }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/re_one_time.js
var CLOVERLEAF_ONE_TIME = defineEvents({ location: "cloverleaf", category: "one_time" }, [
  // ── Tavern & Inn ──
  {
    id: "re_cloverleaf_farmers_wife",
    title: "The Farmer\u2019s Wife",
    exclude: { flags: [{ flag: "vil_farmerwife_met" }] },
    text: "A farmer\u2019s wife sits alone at the back of the tavern, turning a mug she has barely touched. Her husband is away hauling grain, and the harvest was poor. When she notices your pack, she lowers her voice and asks if you are staying in the village tonight. She says she could use some coin, and a little company would not hurt either.",
    choices: [
      { label: "Pay her price", cost: { gold: 25 }, outcome: { text: "You count out the coins. She slips out the back door, and you follow a few minutes later so no one sees. By dawn she is gone, and your essence feels fuller.", soul_delta: "small", unlocks: { flags: [{ flag: "vil_farmerwife_met" }] } } },
      {
        label: "Haggle gently",
        cost: { gold: 15 },
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You keep your voice kind, and she softens and names a smaller price. The night passes quietly, and you leave before the village wakes, fuller in essence.", soul_delta: "small", unlocks: { flags: [{ flag: "vil_farmerwife_met" }] } },
        on_failure: { text: "She flushes, suddenly embarrassed, and says she should not have asked. She leaves her mug and hurries out.", gold_delta: 15 }
      },
      { label: "Decline and leave her be", outcome: { text: "You decline kindly. She nods, a little relieved, and returns to her mug." } }
    ]
  },
  // ── Adventurer Guild ──
  {
    id: "re_cloverleaf_struggling_adventurer",
    title: "The Struggling Adventurer",
    exclude: { flags: [{ flag: "vil_guild_struggler_met" }] },
    text: "A young female adventurer sits alone on a bench near the guild board, her armor patched and one boot split at the seam. Her last hunt went badly, and the guild clerk has just refused her another advance. When she notices your pack, she lowers her voice. She can\u2019t pay in coin, she says, but she can offer something else for a few supplies.",
    choices: [
      { label: "Trade a Basic Healing Potion for a night", cost: { gold: 10 }, outcome: { text: "You hand her the potion. She smiles, a little shy, and leads you to her rented room above the tavern. By dawn she is gone, and your essence feels fuller.", soul_delta: "small", unlocks: { flags: [{ flag: "vil_guild_struggler_met" }] } } },
      {
        label: "Help her without asking for anything",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "You sell her a Basic Healing Potion at a fair price and talk her through a safer hunting route. She laughs, relieved, and insists on buying you a drink. Later, the evening turns warm, and you leave fuller in essence.", soul_delta: "small", gold_delta: 10, exp: "small", unlocks: { flags: [{ flag: "vil_guild_struggler_met" }, { flag: "vil_guild_struggler_friend" }] } },
        on_failure: { text: "Your advice sounds clumsy and she bristles. She buys a Basic Healing Potion and goes back to her bench.", gold_delta: 10, unlocks: { flags: [{ flag: "vil_guild_struggler_met" }] } }
      },
      { label: "Decline and leave her be", outcome: { text: "You shake your head kindly. She nods, embarrassed, and returns to counting her few coins." } }
    ]
  },
  {
    // Only after "Help her without asking for anything" succeeded (vil_guild_struggler_friend).
    id: "re_cloverleaf_struggling_adventurer_followup",
    title: "The Struggling Adventurer: Back on Her Feet",
    gate: { flags: [{ flag: "vil_guild_struggler_friend" }] },
    exclude: { flags: [{ flag: "vil_guild_struggler_followup" }] },
    text: "The young adventurer from the guild bench waves you over, her armor freshly patched and a new boot on her foot. She finished her first hunt using your route, and her purse is heavier than it has been in weeks. She says she owes you.",
    choices: [
      { label: "Accept her thanks", outcome: { text: "She pays you for the advice and slips you a monster part she salvaged. Later, she lingers by your side at the tavern, and the night turns warm. You leave fuller in essence.", soul_delta: "small", gold_delta: 15, exp: "small", unlocks: { flags: [{ flag: "vil_guild_struggler_followup" }] } } },
      {
        label: "Sell her supplies for her next hunt",
        stat_check: { stat: "cha", dc: "medium" },
        on_success: { text: "She buys a Standard Healing Potion and a Basic Antidote, and promises to send her party your way.", gold_delta: 40, exp: "small", unlocks: { flags: [{ flag: "vil_guild_struggler_followup" }] } },
        on_failure: { text: "She buys a Basic Healing Potion and says she\u2019ll save the rest of her coins.", gold_delta: 10, unlocks: { flags: [{ flag: "vil_guild_struggler_followup" }] } }
      }
    ]
  },
  // ── Lumberyard ──
  {
    id: "re_cloverleaf_woodcutters_daughter",
    title: "The Woodcutter\u2019s Daughter",
    exclude: { flags: [{ flag: "vil_lumberyard_cutter_met" }] },
    text: 'A broad-shouldered young woman hauls a log across the lumberyard, sweat darkening her shirt. Her father\u2019s crew is short-handed, and she has been working the saw alone since dawn. She spots you watching and smirks. "Strong arms or just a strong pack?"',
    choices: [
      {
        label: "Help her stack the logs",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You match her pace until the sun sinks. Laughing and out of breath, she pulls you into the drying shed, and the evening turns warm. You leave fuller in essence.", soul_delta: "small", exp: "small", unlocks: { flags: [{ flag: "vil_lumberyard_cutter_met" }] } },
        on_failure: { text: "You drop a log on your foot, and she bursts out laughing. She sends you off with a pat on the back." }
      },
      { label: "Sell her a Basic Stamina Potion", outcome: { text: "You hand her a Basic Stamina Potion. She downs it, pays, and gets back to work.", gold_delta: 10, exp: "small", unlocks: { flags: [{ flag: "vil_lumberyard_cutter_met" }] } } },
      { label: "Wave and move on", outcome: { text: "You wave and walk on. She shrugs and returns to the saw." } }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/re_danger.js
var CLOVERLEAF_DANGER = defineEvents({ location: "cloverleaf", category: "danger" }, [
  {
    // NOTE: no choice here costs anything, so the validator warns "no penalty path". Give a failure a small penalty
    // (e.g. soul_delta: '-small') or move it to filler.
    id: "re_cloverleaf_suspicious_stray_dog",
    title: "The Suspicious Stray Dog",
    text: "A stray village dog approaches you, sniffing the air. It suddenly fixes its eyes on you and lets out a low, uneasy growl, seemingly sensing something unnatural within your body.",
    choices: [
      {
        label: "Toss it some dried meat",
        outcome: { text: "You toss it a piece of dried meat. Distracted by the food, the dog grabs it and trots away." }
      },
      {
        label: "Intimidate the dog",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You release a faint trace of your predatory nature. The dog tucks its tail and quickly runs away.", exp: "medium" },
        on_failure: { text: "Your attempt only makes the dog bark wildly, attracting curious stares from nearby villagers before it finally runs off." }
      },
      { label: "Stay still and look away", requires: { flags: ["lore_parasiteslime_heard"] }, outcome: { text: "The rookie\u2019s tale comes back to you: animals can smell what doesn\u2019t belong. You lower your eyes and stay perfectly calm, letting your host\u2019s scent do the talking. The dog sniffs once, loses interest, and wanders off.", exp: "medium" } }
    ]
  },
  {
    id: "re_cloverleaf_spider_on_forest_road",
    title: "Spider on the Forest Road",
    text: "Walking along the forest road with your pack, you notice thick pale webs strung across the path ahead. A Venomfang Spider drops from the branches, its fangs dripping as it blocks the way.",
    choices: [
      {
        label: "Fight it off",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You swing your pack and knock it back, then finish it before it can recover. You collect its venom sac before moving on.", gold_delta: 15, exp: "medium" },
        on_failure: { text: "It slips past your guard and bites your arm before scuttling away. You expel a portion of your essence into the wound, burning the venom out.", soul_delta: "-small" }
      },
      {
        label: "Use a Basic Light Scroll",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You read the scroll and the flash drives the spider into the trees. You pass through safely.", exp: "medium" },
        on_failure: { text: "The flash only enrages it. It bites your leg, and you pay a village healer to treat the swelling.", gold_delta: -10 }
      },
      { label: "Skirt the thick webs", requires: { flags: ["lore_venomfangnest_heard"] }, outcome: { text: "The hunters said the thickest webs mark a nest. You spot where the strands are thinnest, slip around them through the brush, and leave the spider guarding an empty road.", exp: "medium" } }
    ]
  },
  {
    id: "re_cloverleaf_howl_on_forest_road",
    title: "Howl on the Forest Road",
    text: "Dusk settles over the forest road as you head back toward the village. A low howl rolls through the trees, and a shaggy, wolf-like beast steps onto the path ahead, yellow eyes fixed on your pack. Footsteps echo somewhere behind you.",
    choices: [
      {
        label: "Stand your ground",
        stat_check: { stat: "str", dc: "medium" },
        on_success: { text: "You plant your feet and shove it back with your pack. It hesitates, and a passing adventurer arrives to drive it off. He nods at you and walks on.", exp: "medium", gold_delta: 10 },
        on_failure: { text: "The beast knocks you down and claws your shoulder before the adventurer scares it away. You expel a portion of your essence to close the wound.", soul_delta: "-small" }
      },
      {
        label: "Mask your scent with a Basic Scent-Masking Potion",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You crack open the potion and splash it on your cloak. The beast loses interest and slips back into the trees.", exp: "medium" },
        on_failure: { text: "The smell only draws it closer. The adventurer drives it off, but your potion is wasted and he charges a small fee for the rescue.", gold_delta: -8 }
      },
      { label: "Back toward open ground", requires: { flags: ["lore_howlingatdusk_heard"] }, outcome: { text: "The hunters said whatever howls out here prefers to hunt where it can\u2019t be seen. You back slowly into the open field beside the road, where the beast has no cover. It watches a moment, then slinks away.", exp: "medium" } }
    ]
  },
  {
    id: "re_cloverleaf_prowler_on_forest_road",
    title: "Prowler on the Forest Road",
    text: "Walking past a farm along the forest road, you hear a farmer shouting from his fence. Something is creeping out of the treeline toward his pen, and the animals are screaming. A lean, shadowy beast pauses when it spots you and your pack.",
    choices: [
      {
        label: "Drive it off",
        stat_check: { stat: "vit", dc: "medium" },
        on_success: { text: "You hold your ground and wave your pack until the beast slinks back into the trees. The farmer thanks you with a few coins.", exp: "medium", gold_delta: 10 },
        on_failure: { text: "It lunges and rakes your arm before fleeing. You expel a portion of your essence to seal the wound.", soul_delta: "-small" }
      },
      {
        label: "Set a Basic Beast-Ward Scroll",
        stat_check: { stat: "int", dc: "medium" },
        on_success: { text: "You place the scroll at the fence post and the ward flares to life. The beast backs away, and the grateful farmer buys two more scrolls from you.", gold_delta: 36, exp: "small" },
        on_failure: { text: "You misplace the scroll and the ward flickers out. The beast steals a chicken and flees, and you give the farmer a replacement scroll for free.", gold_delta: -12 }
      },
      { label: "Check the fence for a gap", requires: { flags: ["lore_missinglivestock_heard"] }, outcome: { text: "You remember the hoofprints that led out and never came back. You find a loose board where the beast has been slipping in, and you wedge it shut before it can return. The farmer gives you a coin for the sharp eye.", exp: "small", gold_delta: 10 } }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/re_rumor.js
var heard2 = (topic) => ({ flags: [{ flag: `lore_${topic}_heard` }] });
var CLOVERLEAF_RUMOR = defineEvents({ location: "cloverleaf", category: "rumor" }, [
  {
    id: "re_cloverleaf_rumor_puppet_slime",
    title: "Whispers of the Puppet Slime",
    exclude: heard2("parasiteslime"),
    text: "At a corner table in the tavern, a novice adventurer lowers her voice, retelling a story from a retired adventurer in her village. She speaks of a slime that creeps into a sleeping person\u2019s body and takes control, leaving a mindless husk driven only by instinct. Her party snickers, dismissing it as a tale meant to scare rookies.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear the rest of her tale. Just a rookie\u2019s nightmare, surely.", unlocks: heard2("parasiteslime") } },
      { label: "Move on", outcome: { text: "A tale to scare newcomers. You go about your business.", unlocks: heard2("parasiteslime") } }
    ]
  },
  {
    id: "re_cloverleaf_rumor_empty_traps",
    title: "Whispers of the Empty Traps",
    exclude: heard2("emptytraps"),
    text: "Near the village square, two hunters compare notes over their mugs. Several of their traps in the forest have been found sprung and empty, with no blood and no tracks. They suspect a beast is growing bolder near the old logging trail, and talk of buying Scent-Masking Potions and Beast-Ward Scrolls before heading back out.",
    choices: [
      { label: "Listen closer", outcome: { text: "You catch a few more details as they talk.", unlocks: heard2("emptytraps") } },
      { label: "Move on", outcome: { text: "Hunters always have something to complain about. You leave them to it.", unlocks: heard2("emptytraps") } }
    ]
  },
  {
    id: "re_cloverleaf_rumor_pale_webs",
    title: "Whispers of the Pale Webs",
    exclude: heard2("venomfangnest"),
    text: "Outside the tavern, a few hunters exchange stories about strange webs appearing deeper in the forest. Some claim the webs are unusually thick, while others mention finding small puncture wounds and swollen limbs on those who wander too close. One of them mutters that a good Antidote is worth more than a good sword out there.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the strange webs and the hunters\u2019 encounters.", unlocks: heard2("venomfangnest") } },
      { label: "Move on", outcome: { text: "Sounds like another forest creature causing trouble. You leave them to their conversation.", unlocks: heard2("venomfangnest") } }
    ]
  },
  {
    // Also unlocks the "Pile on the firewood" choice in the global danger event Howling at the Campfire.
    id: "re_cloverleaf_rumor_howling_at_dusk",
    title: "Whispers of the Howling at Dusk",
    exclude: heard2("howlingatdusk"),
    text: "While passing by the tavern, you overhear a few hunters discussing strange howls coming from deeper within the forest. Some say they sound like wolves, though others insist whatever makes them is far too large.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the strange howls and where they were heard.", unlocks: heard2("howlingatdusk") } },
      { label: "Move on", outcome: { text: "Wolves, or something worse. Either way, it\u2019s not your problem today. You continue on your way.", unlocks: heard2("howlingatdusk") } }
    ]
  },
  {
    id: "re_cloverleaf_rumor_missing_livestock",
    title: "Whispers of the Missing Livestock",
    exclude: heard2("missinglivestock"),
    text: "While passing through the village square, you overhear two farmers discussing livestock that have gone missing overnight. They mention finding hoofprints leading toward the forest, but none returning.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about the missing animals and the strange tracks.", unlocks: heard2("missinglivestock") } },
      { label: "Move on", outcome: { text: "Livestock going missing near a monster-infested forest hardly sounds surprising. You carry on.", unlocks: heard2("missinglivestock") } }
    ]
  },
  {
    id: "re_cloverleaf_rumor_broken_sword",
    title: "Whispers of the Broken Sword",
    exclude: heard2("brokensword"),
    text: "While passing by the tavern, you overhear two adventurers discussing a broken sword found near an old hunting trail. Its blade was snapped in half, but there were no signs of a struggle or its owner\u2019s body.",
    choices: [
      { label: "Listen closer", outcome: { text: "You hear a few more details about where the sword was found and who might have owned it.", unlocks: heard2("brokensword") } },
      { label: "Move on", outcome: { text: "Adventurers lose their equipment all the time. You pay little attention and continue on your way.", unlocks: heard2("brokensword") } }
    ]
  }
]);

// src/content/story/random_events/vil_cloverleaf/index.js
var CLOVERLEAF_EVENTS = [
  ...CLOVERLEAF_DISCOVERY,
  ...CLOVERLEAF_FILLER,
  ...CLOVERLEAF_ONE_TIME,
  ...CLOVERLEAF_DANGER,
  ...CLOVERLEAF_RUMOR
];

// src/content/story/random_events/index.js
var RANDOM_EVENTS = [
  ...GLOBAL_RUMOR_EVENTS,
  ...GLOBAL_ONE_TIME_EVENTS,
  ...GLOBAL_FILLER_EVENTS,
  ...EARLY_FILLER_EVENTS,
  ...EARLY_ONE_TIME_EVENTS,
  ...EARLY_DANGER_EVENTS,
  ...MID_FILLER_EVENTS,
  ...MID_ONE_TIME_EVENTS,
  ...MID_DANGER_EVENTS,
  ...CLOVERLEAF_EVENTS
];

// src/content/story/tales/apprentice.js
var TALE_APPRENTICE = {
  id: "tale_apprentice",
  title: "The Eager Apprentice",
  icon: "\u{1F393}",
  owned_by_default: true,
  exclude: { flags: [{ flag: "apprentice_resolved" }] },
  nodes: [
    {
      id: "start",
      text: "A teenager hovers in your doorway, apron two sizes too big. \u201CI\u2019d work for free. I just want to learn.\u201D",
      choices: [
        { label: "Give them a quick lesson", outcome: { text: "You hand over a mortar and a bag of herbs. \u201CWatch closely.\u201D", goto: "lesson" } },
        { label: "Turn them away", outcome: { text: "They leave without arguing, which somehow makes it worse.", unlocks: { flags: [{ flag: "apprentice_resolved" }] } } }
      ]
    },
    {
      id: "lesson",
      screen_break: true,
      text: "The kid watches your hands like they might disappear. You explain the base, the grind, the exact count of the stir.",
      choices: [{
        label: "Walk them through it",
        stat_check: { stat: "int", dc: "easy" },
        on_success: { text: "They repeat it back perfectly and grin.", soul_delta: 5, unlocks: { flags: [{ flag: "apprentice_hired" }, { flag: "apprentice_resolved" }] } },
        on_failure: { text: "Your explanation wanders off a cliff. They leave confused.", goto: "kind" }
      }]
    },
    {
      id: "kind",
      text: "They\u2019re halfway out the door, shoulders slumped. It wasn\u2019t their fault.",
      choices: [
        { label: "Hire them anyway", cost: { gold: 10 }, outcome: { text: "You press a few coins into their hand. They look like you gave them the moon.", soul_delta: 3, unlocks: { flags: [{ flag: "apprentice_hired" }, { flag: "apprentice_resolved" }] } } },
        { label: "Let them go", outcome: { text: "The door closes softly.", unlocks: { flags: [{ flag: "apprentice_resolved" }] } } }
      ]
    }
  ]
};

// src/content/story/tales/midnight_customer.js
var TALE_MIDNIGHT_CUSTOMER = {
  id: "tale_midnight_customer",
  title: "The Midnight Customer",
  icon: "\u{1F319}",
  owned_by_default: false,
  price: 80,
  exclude: { flags: [{ flag: "midnight_customer_done" }] },
  text: "Past closing, a cloaked figure raps on the shutters. \u201CI need something that doesn\u2019t exist yet.\u201D",
  choices: [
    {
      label: "Hear the request",
      stat_check: { stat: "int", dc: "medium" },
      on_success: { text: "You sketch it on a napkin. They pay in advance, in coin and something warmer.", gold_delta: 60, soul_delta: 5, unlocks: { flags: [{ flag: "midnight_customer_done" }] } },
      on_failure: { text: "You promise too much. They leave disappointed.", gold_delta: -10, unlocks: { flags: [{ flag: "midnight_customer_done" }] } }
    },
    { label: "Send them away", outcome: { text: "The shutters stay closed.", unlocks: { flags: [{ flag: "midnight_customer_done" }] } } }
  ]
};

// src/content/story/tales/tl_rookie_adventurer.js
var TALE_ROOKIE_1 = {
  id: "tale_rookie_1",
  title: "A Shiny New Breastplate",
  icon: "\u{1F5E1}\uFE0F",
  chain_title: "The Rookie Adventurer",
  // shown in the Anthology instead of the Act I title
  act: 1,
  price: 40,
  exclude: { flags: [{ flag: "rookie_1_done" }] },
  nodes: [
    {
      id: "start",
      text: "A young woman clanks up to your stall in a breastplate so new it still has the price tag on. \u201CI\u2019m Tessa. Day one of my adventuring career. I need a map of the Greywood.\u201D",
      choices: [
        { label: "Sell her an honest map", outcome: { text: "You charge a fair price. Tessa counts her coins twice and beams.", gold_delta: 5, goto: "trouble" } },
        { label: "Sell her the fancy map, at a markup", outcome: { text: "She doesn\u2019t haggle. You feel a small pang in your chest, right next to the profit.", gold_delta: 12, goto: "trouble" } }
      ]
    },
    {
      id: "trouble",
      screen_break: true,
      text: "She is back by evening, muddy and furious. \u201CA goblin snatched the map right out of my hands! I didn\u2019t even draw my sword!\u201D",
      choices: [
        {
          label: "Help her chase the thief",
          stat_check: { stat: "str", dc: "easy" },
          on_success: { text: "You catch the goblin by the collar. It coughs up the map and a few stolen coins.", gold_delta: 8, goto: "resolve" },
          on_failure: { text: "The goblin is faster than you hoped. You limp back with grass in your hair.", soul_delta: -2, goto: "resolve" }
        },
        { label: "Tell her to watch her pockets next time", outcome: { text: "She nods, red-faced, and writes it down in a tiny notebook.", goto: "resolve" } }
      ]
    },
    {
      id: "resolve",
      text: "Tessa straightens her dented breastplate. \u201CI\u2019ll try again tomorrow. Thank you. Really.\u201D",
      choices: [
        { label: "Wish her luck", outcome: { text: "\u201CLuck is for people with a plan,\u201D she says. \u201CBut I\u2019ll take it.\u201D", soul_delta: 2, unlocks: { flags: [{ flag: "rookie_met" }, { flag: "rookie_1_done" }] } } },
        { label: "Give her a lucky charm", cost: { gold: 5 }, outcome: { text: "You press a small carved charm into her palm. She holds it like it might break.", soul_delta: 4, unlocks: { flags: [{ flag: "rookie_met" }, { flag: "rookie_has_charm" }, { flag: "rookie_1_done" }] } } }
      ]
    }
  ]
};
var TALE_ROOKIE_2 = {
  id: "tale_rookie_2",
  title: "The Cellar Job",
  icon: "\u{1F5E1}\uFE0F",
  chain_head: "tale_rookie_1",
  act: 2,
  gate: { flags: [{ flag: "rookie_met" }] },
  exclude: { flags: [{ flag: "rookie_2_done" }] },
  nodes: [
    {
      id: "start",
      text: "Tessa is back, a little less shiny and a little more dented. \u201CFirst paying job! A tavern cellar full of giant rats. I need supplies, and a second opinion.\u201D",
      choices: [
        { label: "Sell her rat bait and a torch", outcome: { text: "You bundle the supplies. She tucks them away like treasure.", gold_delta: 6, goto: "descent" } },
        { label: "Tell her to skip the cellar", outcome: { text: "\u201CEveryone starts somewhere,\u201D she says. \u201CEven in a cellar.\u201D", goto: "descent" } }
      ]
    },
    {
      id: "descent",
      screen_break: true,
      text: "She comes back with a torn sleeve and a grin, three rat tails on a string. \u201CWorked! Mostly. One bit me, and something in the back was growling.\u201D",
      choices: [
        { label: "Hand her the lucky charm back", requires: { flags: ["rookie_has_charm"] }, outcome: { text: "She tightens her grip on it. \u201CIt growled less when I held this. I swear.\u201D", soul_delta: 3, goto: "reward" } },
        {
          label: "Bandage her arm",
          stat_check: { stat: "int", dc: "easy" },
          on_success: { text: "Clean wrap, neat knot. She flexes her arm and stares at it, impressed.", soul_delta: 2, goto: "reward" },
          on_failure: { text: "The bandage ends up on backwards. She wears it anyway, out of politeness.", goto: "reward" }
        },
        { label: "Laugh it off and offer her tea", outcome: { text: "She laughs for the first time that day.", goto: "reward" } }
      ]
    },
    {
      id: "reward",
      text: "The tavern keeper pays her in coins and a free meal. Tessa pushes a few coins across your counter. \u201CFor the supplies. And the advice.\u201D",
      choices: [
        { label: "Take the coins", outcome: { text: "Business is business. She seems relieved you took them.", gold_delta: 10, unlocks: { flags: [{ flag: "rookie_2_done" }] } } },
        { label: "Wave the coins away", outcome: { text: "\u201CSpend it on better armor,\u201D you tell her. She hesitates, then nods.", soul_delta: 4, unlocks: { flags: [{ flag: "rookie_2_done" }, { flag: "rookie_trusts_you" }] } } }
      ]
    }
  ]
};
var TALE_ROOKIE_3 = {
  id: "tale_rookie_3",
  title: "Her First Real Quest",
  icon: "\u{1F5E1}\uFE0F",
  chain_head: "tale_rookie_1",
  act: 3,
  gate: { flags: [{ flag: "rookie_2_done" }] },
  exclude: { flags: [{ flag: "rookie_3_done" }] },
  nodes: [
    {
      id: "start",
      text: "Tessa strides into your stall in patched leather and a battered sword. The breastplate is gone. \u201CThe guild posted a real quest. Escort a caravan to the next town. I need to stock up for the road.\u201D",
      choices: [
        { label: "Sell her a full travel kit", outcome: { text: "You pack rope, rations and a spare bowstring. She pays without checking the price.", gold_delta: 12, goto: "board" } },
        { label: "Offer to look over her contract", outcome: { text: "You squint at the fine print. She watches like a student at a lecture.", goto: "board" } }
      ]
    },
    {
      id: "board",
      screen_break: true,
      text: "The contract has a clause she missed: she pays for any lost cargo out of her own pocket. \u201CIs that normal?\u201D she whispers.",
      choices: [
        {
          label: "Argue the clause away",
          stat_check: { stat: "cha", dc: "easy" },
          on_success: { text: "The guild clerk blinks, sighs, and strikes the clause. Tessa stares at you like you performed magic.", soul_delta: 3, goto: "farewell" },
          on_failure: { text: "The clerk isn\u2019t moved. Tessa signs anyway, jaw set. \u201CI\u2019ll just be careful.\u201D", goto: "farewell" }
        },
        { label: "Tell her to sign and be careful", outcome: { text: "She signs. Her hand barely shakes.", goto: "farewell" } }
      ]
    },
    {
      id: "farewell",
      text: "The caravan rolls out at dawn. Tessa waves from the back of the lead wagon, small and bright against the road.",
      choices: [
        { label: "Wave back and go about your day", outcome: { text: "You wave until the wagon is a dot. Then you turn back to your stall and sell a few trinkets.", gold_delta: 8, unlocks: { flags: [{ flag: "rookie_3_done" }] } } },
        { label: "Slip her a final coin pouch", cost: { gold: 10 }, outcome: { text: "She sees it, tries to refuse, and laughs when you shake your head. Years from now, travelers may speak of her.", soul_delta: 6, unlocks: { flags: [{ flag: "rookie_3_done" }, { flag: "rookie_legend" }] } } }
      ]
    }
  ]
};

// src/content/story/tales/index.js
var TALES = [
  TALE_APPRENTICE,
  TALE_MIDNIGHT_CUSTOMER,
  TALE_ROOKIE_1,
  TALE_ROOKIE_2,
  TALE_ROOKIE_3
];

// src/content/story/arcs/landlord/chapter1.js
var LANDLORD_CHAPTER_1 = {
  id: "landlord_ch1",
  title: "Checking In",
  chapter: 0,
  stub: false,
  nodes: [
    {
      id: "start",
      cg: "landlord_cg1",
      text: 'The landlord is back, right on schedule, eyeing your shelves with open curiosity. "Business good?" he asks, in a tone that suggests he already knows the answer.',
      choices: [
        {
          label: "Keep it vague",
          outcome: {
            text: '"Can\u2019t complain," you say. He nods slowly, like that\u2019s the answer he expected, and the one he\u2019ll remember.',
            chapter_complete: true,
            unlocks: { cg: "landlord_cg1" },
            cg: "landlord_cg1",
            goto: "exit"
          }
        },
        {
          label: "Show him the ledger",
          outcome: {
            text: 'He whistles at the numbers, impressed despite himself. "Didn\u2019t expect that," he admits, then charges a small "records fee" anyway.',
            gold_delta: -5,
            chapter_complete: true,
            unlocks: { cg: "landlord_cg1" },
            cg: "landlord_cg1",
            goto: "exit"
          }
        }
      ]
    },
    { id: "exit", exit: true }
  ]
};

// src/content/story/arcs/landlord/chapter2.js
var LANDLORD_CHAPTER_2 = {
  id: "landlord_ch2",
  title: "The Real Offer",
  chapter: 1,
  stub: false,
  nodes: [
    {
      id: "start",
      text: '"Word\u2019s gotten around about your shop," the landlord says, dropping the pretense of small talk. "I could make some things easier for you. For a cut."',
      choices: [
        {
          label: "Take the deal",
          outcome: {
            text: 'You shake on it. Whatever "easier" turns out to mean, you\u2019ll find out soon enough.',
            gold_delta: 20,
            arc_complete: true,
            cg: "landlord_cg2_corrupt",
            unlocks: { cg: "landlord_cg2_corrupt" },
            goto: "exit"
          }
        },
        {
          label: "Haggle the cut down",
          stat_check: { stat: "cha", dc: "medium" },
          on_success: {
            text: "You find the exact number he can\u2019t refuse. He shakes your hand, mildly annoyed and mostly impressed.",
            gold_delta: 30,
            arc_complete: true,
            cg: "landlord_cg2_corrupt",
            unlocks: { cg: "landlord_cg2_corrupt" },
            goto: "exit"
          },
          on_failure: {
            text: "He sees right through you, and the cut goes up instead of down.",
            gold_delta: -10,
            arc_complete: true,
            goto: "exit"
          }
        },
        {
          label: "Turn him down",
          outcome: {
            text: '"Your loss," he says, and means it. He doesn\u2019t come around as often after that, which might be its own kind of answer.',
            arc_complete: true,
            cg: "landlord_cg2_honest",
            unlocks: { cg: "landlord_cg2_honest" },
            goto: "exit"
          }
        }
      ]
    },
    { id: "exit", exit: true }
  ]
};

// src/content/story/arcs/landlord/ar_intro.js
var LANDLORD_OPENER_FLAG = "met_landlord_arc";
var LANDLORD_OPENER = {
  id: "arc_landlord_intro",
  arc_id: "landlord",
  phase: ["early", "mid"],
  // pages 2-60 on a 100-page run
  title: "The Landlord",
  icon: "\u{1F5DD}\uFE0F",
  owned_by_default: true,
  exclude: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
  nodes: [
    {
      id: "start",
      text: 'A man in a coat two sizes too warm for the season leans on your counter like he owns the place. Technically, he might. "New owner," he says. "We should talk about the lease."',
      choices: [
        {
          label: "Hear him out",
          outcome: {
            text: "He names a number that\u2019s more than fair, then adds, almost as an afterthought, that he\u2019ll stop by to check on things. You get the sense that isn\u2019t optional.",
            unlocks: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
            goto: "exit"
          }
        },
        {
          label: "Ask who put him in charge of the block",
          outcome: {
            text: '"Nobody," he says, entirely unbothered. "Ask around." You get the feeling people have, and the answers weren\u2019t reassuring.',
            unlocks: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
            goto: "exit"
          }
        }
      ]
    },
    { id: "exit", exit: true }
  ]
};

// src/content/story/arcs/landlord/index.js
var LANDLORD_CHAPTERS = [LANDLORD_CHAPTER_1, LANDLORD_CHAPTER_2];
var LANDLORD_ARC = {
  id: "landlord",
  // Anthology card data (the arc is what you buy, not the opener)
  title: "The Landlord",
  icon: "\u{1F5DD}\uFE0F",
  owned_by_default: false,
  price: 150,
  opener: LANDLORD_OPENER,
  opener_flag: LANDLORD_OPENER_FLAG,
  gate: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
  exclude: null,
  chapters: LANDLORD_CHAPTERS.length,
  chapter_min_gaps: [3, 5],
  // pages to wait: [after the opener flag before ch1, after ch1 before ch2]
  chapter_content: LANDLORD_CHAPTERS
};

// src/content/story/arcs/index.js
var ARCS = [LANDLORD_ARC];

// src/content/story/main_story.js
var INTROS = [
  {
    id: "intro_1",
    title: "The Wounded Peddler",
    beat_type: "main_intro",
    nodes: [
      {
        id: "start",
        image: "/assets/BannerFallback.png",
        text: "You find a dying peddler sprawled beside a deserted road. His cart lies overturned, its contents scattered across the dirt. Bandits, or something worse, took nearly everything.\n\nHis life force flickers. A convenient vacancy.",
        choices: [
          { label: "Take the body", outcome: { text: "You enter the failing body, assimilating its memories as you seize control.", goto: "stock" } }
        ]
      },
      {
        id: "stock",
        screen_break: true,
        text: "Among the scattered belongings, a few potions and magical scrolls survived, along with a small pouch of gold.\n\nThe peddler\u2019s memories show what such goods are worth. A merchant earns gold, hears every rumor and draws no suspicion. A sensible way to survive here.",
        choices: [
          { label: "Materialize supplies", outcome: { text: "You spend 10 Soul Essence to materialize potions and scrolls, and your reserves thin out.\n\nWith your stock ready and the road ahead, your life as a merchant begins.", soul_delta: -10 } }
        ]
      }
    ]
  },
  {
    id: "intro_2",
    title: "The Sleeping Merchant",
    beat_type: "main_intro",
    nodes: [
      {
        id: "start",
        image: "/assets/BannerFallback.png",
        text: "You find a merchant sleeping beside a dying campfire. His caravan stopped here after a profitable trip, and he celebrated a little too enthusiastically.\n\nExhaustion and drink have loosened his hold on his own body. Careless of him.",
        choices: [
          { label: "Take the body", outcome: { text: "You slip into the sleeping body, assimilating memories of trade, familiar roads and valuable goods.", goto: "stock" } }
        ]
      },
      {
        id: "stock",
        screen_break: true,
        text: "His pack holds herbs, potions and magical scrolls, plus a pouch of gold.\n\nHis memories are full of customers and easy profit. Keeping up the trade is the simplest way to earn gold and learn how this world works.",
        choices: [
          { label: "Materialize supplies", outcome: { text: "You spend 10 Soul Essence to materialize extra potions and scrolls, and the glow in you dims.\n\nMorning approaches. The caravan will soon leave, and so will you.", soul_delta: -10 } }
        ]
      }
    ]
  },
  {
    id: "intro_3",
    title: "The Wounded Porter",
    beat_type: "main_intro",
    nodes: [
      {
        id: "start",
        image: "/assets/BannerFallback.png",
        text: "You find a wounded porter crawling away from a dungeon entrance. The adventuring party is gone, leaving broken gear and scattered supplies behind.\n\nHis life force is fading, and nobody is coming back for him. How thoughtful.",
        choices: [
          { label: "Take the body", outcome: { text: "You enter the failing body, assimilating memories of the expedition and the trade that feeds on adventurers.", goto: "stock" } }
        ]
      },
      {
        id: "stock",
        screen_break: true,
        text: "His backpack holds potions, magical scrolls, salvaged goods and a small pouch of gold from earlier expeditions.\n\nHis memories point to a simple opportunity. Adventurers always need supplies, and selling to them pays well and gives you a reason to travel.",
        choices: [
          { label: "Materialize supplies", outcome: { text: "You spend 10 Soul Essence to materialize more potions and scrolls, and your reserves sag.\n\nThe nearest settlement is down the road. Someone there needs what you sell.", soul_delta: -10 } }
        ]
      }
    ]
  }
];
var CHECKPOINTS = [
  {
    id: "checkpoint_1",
    title: "The Gate Toll",
    beat_type: "main_checkpoint",
    page_range: { min: 20, max: 30 },
    text: "The gate guard holds out a hand. \u201CMerchants pay. Or you can make it worth my while to look away.\u201D",
    choices: [
      { label: "Pay 40 gold", cost: { gold: 40 }, outcome: { text: "He waves you through, smiling." } },
      { label: "Offer a sliver of your essence", cost: { soul: 8 }, outcome: { text: "The guard shivers, nods, and steps aside. You feel a little thinner." } },
      {
        label: "Talk your way through",
        stat_check: { stat: "cha", dc: "hard" },
        on_success: { text: "You chat until he forgets he asked. Free passage.", exp: 1 },
        on_failure: { text: "He takes his toll anyway, plus a \u201Ctalking fee\u201D.", gold_delta: -60 }
      }
    ]
  },
  {
    id: "checkpoint_2",
    title: "The Guild Audit",
    beat_type: "main_checkpoint",
    page_range: { min: 55, max: 65 },
    text: "A clerk from the Merchants\u2019 Guild arrives with a ledger and a stern expression. \u201CEvery trader is audited. Show me your books.\u201D",
    choices: [
      { label: "Hand over honest books", outcome: { text: "Dull, but clean. He stamps your license.", unlocks: { flags: [{ flag: "guild_audit_clean" }] } } },
      { label: "Bribe the clerk (80 gold)", cost: { gold: 80 }, outcome: { text: "The books are \u201Clost\u201D. The clerk is suddenly very friendly." } }
    ]
  }
];
var ENDPOINT = {
  id: "endpoint",
  title: "The Season\u2019s End",
  beat_type: "main_endpoint",
  page_range: { min: 100, max: 100 },
  text: "The season\u2019s last market day. Lamps lit, stall packed, and the host\u2019s body starting to fail under you. The harvest is near. The ledger, at least, is balanced.",
  choices: [{ label: "Close the ledger", outcome: { text: "You close the ledger. Time to collect." } }]
};

// src/content/story/world.js
var PHASES = {
  early: [0, 0.3],
  mid: [0.3, 0.6],
  late: [0.6, null]
};
var village = (id, danger, window) => ({
  kind: "village",
  window,
  danger,
  enter: `vil_${id}_enter`,
  deny: `vil_${id}_deny`
});
var city = (id, danger, window, districts, open_districts) => ({
  kind: "city",
  window,
  danger,
  enter: `city_${id}_enter`,
  deny: `city_${id}_deny`,
  pass: `city_${id}_pass`,
  districts,
  open_districts
});
var LOCATIONS = {
  cloverleaf: village("cloverleaf", "low", [0.02, 0.6]),
  rivermist: village("rivermist", "very_low", [0.02, 0.6]),
  ironvein: village("ironvein", "high", [0.2, 0.8]),
  cindergate: city(
    "cindergate",
    "medium_high",
    [0.4, null],
    ["tavern_inn", "market_square", "temple", "blacksmith_quarter", "mercenary_guild", "adventurer_guild", "bathhouse", "red_light", "slums_back_alleys"],
    ["red_light", "slums_back_alleys"]
  )
};
var WORLD = { PHASES, LOCATIONS };

// src/content/endings.js
var ENDINGS = [
  {
    id: "ending_default",
    title: "Another Season",
    points: 30,
    condition: {},
    text: "The season closes, and so does the host\u2019s usefulness. You gather the last usable essence and press it into a small crystal.\n\nAdequate. You leave the body behind and go looking for a better one."
  },
  {
    id: "ending_ruin",
    title: "Threadbare",
    points: 20,
    condition: { max_gold: 49, max_soul_essence: 19 },
    text: "An empty purse and a thin glow. The harvest is barely a mouthful, and the crystal comes out the size of a pebble.\n\nYou sulk about it all the way to the next dimension."
  },
  {
    id: "ending_prosperous",
    title: "A Shop Worth Keeping",
    points: 40,
    condition: { min_gold: 500 },
    text: "The ledger is black, the shelves are full, and the host\u2019s name hangs over a real storefront.\n\nYou don\u2019t care about the shop. You care that a comfortable host makes for a very comfortable meal."
  },
  {
    id: "ending_devoted",
    title: "Beyond the Ledger",
    points: 40,
    condition: { min_soul_essence: 100 },
    text: "Your reserves are full to bursting. You could skip the harvest entirely, and you hesitate anyway, which is something dangerously close to fondness.\n\nYou will deny this later."
  },
  {
    id: "ending_legend",
    title: "A Legend of the Roads",
    points: 60,
    condition: { min_gold: 500, min_soul_essence: 100 },
    text: "A rich host and an overflowing glow. The crystal that condenses is the finest you have ever made.\n\nPeople will tell stories about the merchant who got both. You would call it luck, but you prefer \u201Ctalent\u201D."
  }
];
var EPILOGUES = [
  {
    id: "epilogue_clean_books",
    title: "Clean Books",
    condition: { flags_required: ["guild_audit_clean"] },
    text: "The Guild framed the host\u2019s audit stamp. You are long gone, but apprentices still stop to look at it."
  }
];
var FAILURE_ENDINGS = [
  {
    id: "failure_soul_depleted",
    title: "Hollowed Out",
    points: 15,
    condition: { reason: "soul_depleted" },
    text: "The last of your essence gutters out, and instinct takes over. You turn on the only source left and drink the host dry, down to the last warm flicker.\n\nBitter, as always. You curl up inside the husk and sleep, small and thin, until hunger wakes you and it is time to find another."
  }
];

// src/content/cg_manifest.js
var CG_MANIFEST = [
  { id: "landlord_cg1", npc_id: "landlord", title: "Checking In", path: "/assets/female.png" },
  { id: "landlord_cg2_corrupt", npc_id: "landlord", title: "The Cut", path: "/assets/female.png" },
  { id: "landlord_cg2_honest", npc_id: "landlord", title: "Your Loss", path: "/assets/female.png" }
];

// src/core/data/constants.js
var EVENT_TYPE = {
  RANDOM: "random_event",
  TALE: "tale",
  ARC: "arc",
  INTRO: "main_intro",
  CHECKPOINT: "main_checkpoint",
  ENDPOINT: "main_endpoint"
};
var BEAT_TYPES = /* @__PURE__ */ new Set([EVENT_TYPE.INTRO, EVENT_TYPE.ENDPOINT]);
var CHECKPOINT_TYPES = /* @__PURE__ */ new Set([EVENT_TYPE.INTRO, EVENT_TYPE.CHECKPOINT, EVENT_TYPE.ENDPOINT]);
var GAME_OVER_REASON = { SOUL_DEPLETED: "soul_depleted" };
var EVENT_CATEGORY = {
  DANGER: "danger",
  // risk; must have a penalty path
  ONE_TIME: "one_time",
  // excludes itself with a flag; Soul fillers, stat events, global randoms
  FILLER: "filler",
  // repeatable; gold / soul / exp
  RUMOR: "rumor",
  // no rewards, no checks; sets lore_<topic>_heard
  DISCOVERY: "discovery"
  // introduces a village / city (enter / deny flags)
};
var EVENT_CATEGORIES = new Set(Object.values(EVENT_CATEGORY));

// src/core/config/engine_defaults.js
var STAT_BASE_CONFIG = { intercept: 40, rate: 2, softCap: 80, hardCap: 20, overcapStep: 5, overcapRate: 1 };
var DC_MODIFIERS = { easy: 0.15, medium: 0, hard: -0.2 };
var EVENT_TYPE_MODIFIERS = {
  random_event: 0.05,
  tale: 0,
  arc: -0.05,
  main_intro: 0.05,
  main_checkpoint: 0,
  main_endpoint: -0.1
};
var DIFFICULTY_CHECK_MODIFIERS = { 1: 0, 2: -0.05, 3: -0.1 };
var STAT_CHECK_CONFIG = {
  statBase: STAT_BASE_CONFIG,
  dcModifiers: DC_MODIFIERS,
  eventTypeModifiers: EVENT_TYPE_MODIFIERS,
  difficultyModifiers: DIFFICULTY_CHECK_MODIFIERS,
  pageScaleMaxPenalty: -0.08,
  probCeiling: 0.9,
  probFloorDefault: 0.05
};
var PACING_CONFIG = {
  randomEventCooldown: 6,
  // Event mix by phase (story/world.js PHASES: early / mid / late, as fractions of total_pages). Each page, one
  // bucket is rolled by these shares: 'tale' plus one bucket per random category (danger, one_time, filler, rumor).
  // Shares need not sum to 100: empty buckets are dropped and the rest are rescaled. Discovery is NOT here: it has
  // its own lane (discoveryLane below), and so do arc openers (openerLane). Near a phase boundary the two phases'
  // shares are blended (phaseBlend). PLACEHOLDERS: tune with tools/smoke.mjs.
  phaseShares: {
    default: { tale: 18, danger: 14, one_time: 22, filler: 36, rumor: 10 },
    early: { tale: 18, danger: 12, one_time: 22, filler: 38, rumor: 10 },
    mid: { tale: 20, danger: 20, one_time: 18, filler: 32, rumor: 10 },
    late: { tale: 25, danger: 25, one_time: 12, filler: 28, rumor: 10 }
  },
  // Width of the blend band around each phase boundary, as a fraction of total_pages (0.1 = 10% of the run,
  // centered on the boundary). Shares and the reward multiplier change gradually across it. 0 = hard edge.
  phaseBlend: 0.1,
  // When a bucket holds both location events and generic ones, this % of draws go to a location event.
  locationShare: 60,
  // Discovery lane. Each eligible discovery event has a chance per page of
  //   p = min(cap, base + step * age)   (age = pages since its window opened; all values are 0..1)
  // and the lane fires with probability 1 - product(1 - p) over the eligible events. gapPages = minimum pages
  // between two discoveries. An undiscovered location may never appear in a run (by design). PLACEHOLDERS.
  discoveryLane: { base: 0.02, step: 0.02, cap: 0.5, gapPages: 5 },
  // Arc opener lane. Only owned arcs. The chance starts at `base` when the opener's page window opens and ramps
  // linearly to 1 (a guaranteed deadline) at the end of the window. PLACEHOLDER.
  openerLane: { base: 0.05 },
  maxConsecutiveRandom: 4,
  // after this many random events in a row, a tale is forced (if one is eligible)
  maxConsecutiveTales: 1,
  // a tale may join the roll while fewer than this many tales just played (1 = never back to back)
  arcCooldownPages: 3,
  // an arc that lost the start pick waits this many pages
  arcGlobalCooldownPages: 3,
  // after an arc ends, no new arc starts for this many pages
  spilloverGap: 3,
  // chapter gap once past total_pages
  spilloverMax: 15
  // pages past total_pages before the Endpoint fires regardless of an active/pending arc
};
var LEVEL_CONFIG = {
  startLevel: 1,
  maxLevel: 99,
  expBase: 10,
  expStep: 5,
  pointsPerLevel: 4,
  exp: { statCheckPass: 1, chapterComplete: 3, arcComplete: 5 }
};
var REWARD_TIERS = {
  exp: { small: 1, medium: 2, large: 5 },
  soul: { small: 5, medium: 10, large: 20 },
  gold: { small: 10, medium: 30, large: 80 }
};
var REWARD_SCALE = { early: 1, mid: 1.5, late: 2 };
var STAT_LIMITS = { min: 2, max: 50 };
var START_RESOURCE_DEFAULTS = { gold: { min: 30, max: 80 }, soul: { min: 15, max: 30 } };

// src/core/systems/helpers/flagHelpers.js
function flattenFlagUnlocks(flagsArr) {
  const out = [];
  (flagsArr ?? []).forEach((f) => {
    if (f.flag) out.push(f.flag);
    if (f.or) out.push(...f.or);
    if (f.and) out.push(...f.and);
  });
  return out;
}

// src/core/systems/helpers/storyExpand.js
var pageAt = (fraction, totalPages) => Math.round(fraction * totalPages);
function windowRange(win, totalPages) {
  if (!Array.isArray(win)) return null;
  if (!Number.isFinite(totalPages)) throw new Error("windowRange: total_pages is required to turn fractions into pages.");
  const min = Math.max(2, pageAt(win[0], totalPages));
  if (win[1] == null) return { min };
  return { min, max: Math.max(min, pageAt(win[1], totalPages)) };
}
function phaseRange(phases2, PHASES2, totalPages) {
  const wins = [].concat(phases2 ?? []).map((p3) => PHASES2?.[p3]).filter(Boolean);
  if (!wins.length) return null;
  const from = Math.min(...wins.map((w) => w[0]));
  const to = wins.some((w) => w[1] == null) ? null : Math.max(...wins.map((w) => w[1]));
  return windowRange([from, to], totalPages);
}
function expandEvent(e, { PHASES: PHASES2, LOCATIONS: LOCATIONS2 }, totalPages) {
  if (!e || e.phase == null && !e.location && !e.discovers) return e;
  const loc = e.location ? LOCATIONS2[e.location] : null;
  const disc2 = e.discovers ? LOCATIONS2[e.discovers] : null;
  const place = loc ?? disc2;
  const gate = { ...e.gate ?? {} };
  if (!gate.page) {
    let range = null;
    if (e.phase != null) range = phaseRange(e.phase, PHASES2, totalPages);
    else if (place?.window) range = windowRange(place.window, totalPages);
    if (range) gate.page = range;
  }
  if (loc) {
    const needed = [loc.enter];
    if (loc.pass && e.district && !(loc.open_districts ?? []).includes(e.district)) needed.push(loc.pass);
    gate.flags = [...gate.flags ?? [], ...needed.map((flag) => ({ flag }))];
  }
  let exclude = e.exclude;
  if (disc2 && !exclude?.flags?.length) exclude = { ...exclude ?? {}, flags: [{ or: [disc2.enter, disc2.deny] }] };
  return { ...e, ...Object.keys(gate).length ? { gate } : {}, ...exclude !== e.exclude ? { exclude } : {} };
}
var tierValue = (field, v, tiers2) => {
  if (typeof v !== "string") return v;
  const m = /^(-?)([a-z_]+)$/.exec(v.trim());
  const n = m ? tiers2[field]?.[m[2]] : void 0;
  return n == null ? v : m[1] ? -n : n;
};
var resolveOutcome = (o, tiers2) => {
  if (!o) return o;
  const out = { ...o };
  const tiered = [];
  if (o.exp !== void 0) {
    out.exp = tierValue("exp", o.exp, tiers2);
    if (typeof o.exp === "string" && typeof out.exp === "number") tiered.push("exp");
  }
  if (o.soul_delta !== void 0) {
    out.soul_delta = tierValue("soul", o.soul_delta, tiers2);
    if (typeof o.soul_delta === "string" && typeof out.soul_delta === "number") tiered.push("soul_delta");
  }
  if (o.gold_delta !== void 0) {
    out.gold_delta = tierValue("gold", o.gold_delta, tiers2);
    if (typeof o.gold_delta === "string" && typeof out.gold_delta === "number") tiered.push("gold_delta");
  }
  if (tiered.length) out.tiered = tiered;
  return out;
};
var resolveChoice = (c, tiers2) => ({
  ...c,
  ...c.outcome ? { outcome: resolveOutcome(c.outcome, tiers2) } : {},
  ...c.on_success ? { on_success: resolveOutcome(c.on_success, tiers2) } : {},
  ...c.on_failure ? { on_failure: resolveOutcome(c.on_failure, tiers2) } : {}
});
function resolveTiers(e, tiers2) {
  if (!e) return e;
  return {
    ...e,
    ...Array.isArray(e.choices) ? { choices: e.choices.map((c) => resolveChoice(c, tiers2)) } : {},
    ...Array.isArray(e.nodes) ? { nodes: e.nodes.map((n) => n.choices ? { ...n, choices: n.choices.map((c) => resolveChoice(c, tiers2)) } : n) } : {}
  };
}

// src/core/systems/helpers/storyValidation.js
var STAT_KEYS = ["str", "int", "cha", "vit"];
var MIN_GENERIC_PER_PHASE = 10;
var choicesOf = (e) => Array.isArray(e.nodes) ? e.nodes.flatMap((n) => n.choices ?? []) : e.choices ?? [];
var pageChoiceSets = (e) => Array.isArray(e.nodes) ? e.nodes.filter((n) => !n.exit).map((n) => n.choices ?? []) : [e.choices ?? []];
var outcomesOf = (e) => choicesOf(e).flatMap((c) => [c.outcome, c.on_success, c.on_failure].filter(Boolean));
var flagsSetBy = (o) => flattenFlagUnlocks(o?.unlocks?.flags);
var excludeFlags = (e) => flattenFlagUnlocks(e.exclude?.flags);
var hurts = (o) => (o.gold_delta ?? 0) < 0 || (o.soul_delta ?? 0) < 0 || Object.values(o.stat_delta ?? {}).some((v) => v < 0);
var badWindow = (win) => !Array.isArray(win) || typeof win[0] !== "number" || win[1] != null && typeof win[1] !== "number" || win[0] < 0 || win[0] > 1 || win[1] != null && (win[1] > 1 || win[1] <= win[0]);
function findGlobalScalingIssues(events) {
  const issues = [];
  (events ?? []).forEach((e) => {
    const isGlobal = e.phase == null && !e.location && !e.discovers && !e.gate?.page && e.category !== EVENT_CATEGORY.DISCOVERY;
    if (!isGlobal) return;
    if (outcomesOf(e).some((o) => typeof o.gold_delta === "number" && o.gold_delta !== 0 && !o.tiered?.includes("gold_delta"))) {
      issues.push(`Global event '${e.id}' has a raw gold_delta, which never scales. Use a gold tier ('small' / 'medium' / 'large') or give the event a phase.`);
    }
    if (choicesOf(e).some((c) => c.cost)) issues.push(`Global event '${e.id}' has a cost, which never scales. Remove it or give the event a phase.`);
  });
  return issues;
}
function validateStory(story, cgManifest = [], world = null) {
  if (!import.meta.env?.DEV) return;
  const w = (m) => console.warn(`\u26A0 [story] ${m}`);
  const total = story.total_pages;
  const intros = story.intros ?? [];
  const cps = story.checkpoints ?? [];
  if (!intros.length) w("No intros. Add at least one to INTROS.");
  intros.forEach((i) => {
    if (i.type !== "main_intro") w(`Intro '${i.id}' must have beat_type 'main_intro'.`);
  });
  let prevMin = 1;
  cps.forEach((cp) => {
    const r = cp.page_range;
    if (!r || r.min == null || r.max == null) {
      w(`Checkpoint '${cp.id}' needs page_range: { min, max }.`);
      return;
    }
    if (r.min > r.max) w(`Checkpoint '${cp.id}' range has min ${r.min} > max ${r.max}.`);
    if (r.min < 2 || r.max > total) w(`Checkpoint '${cp.id}' range ${r.min}-${r.max} is outside 2..${total}.`);
    if (r.max < prevMin) w(`Checkpoint '${cp.id}' range ends before the previous checkpoint's range starts (keep CHECKPOINTS in story order).`);
    prevMin = Math.max(prevMin, r.min);
    if (!CHECKPOINT_TYPES.has(cp.type) || cp.type === "main_intro") w(`Checkpoint '${cp.id}' has bad type '${cp.type}'.`);
  });
  if (cps[cps.length - 1]?.type !== "main_endpoint") w("Last checkpoint should be main_endpoint.");
  if (!(story.endings ?? []).some((e) => !e.condition || Object.keys(e.condition).length === 0)) w("No guaranteed default ending (empty condition).");
  const reason = GAME_OVER_REASON.SOUL_DEPLETED;
  if (!(story.failure_endings ?? []).some((f) => f.condition?.reason == null || f.condition.reason === reason)) {
    w(`No failure ending matches '${reason}'. Add one (a condition without a reason matches any).`);
  }
  const all = [...intros, ...cps, ...story.random_events ?? [], ...story.tales ?? [], ...(story.arcs ?? []).flatMap((a2) => a2.chapter_content ?? [])];
  const seenIds = /* @__PURE__ */ new Set();
  all.forEach((e) => {
    if (!e.id) {
      w(`An event has no id (title '${e.title ?? "?"}').`);
      return;
    }
    if (seenIds.has(e.id)) w(`Duplicate event id '${e.id}'.`);
    seenIds.add(e.id);
  });
  all.forEach((e) => {
    if (e.stub) return;
    pageChoiceSets(e).forEach((set) => {
      if (!set.length) {
        w(`'${e.id}' has a page with no choices (no button would show).`);
        return;
      }
      if (set.every((c) => c.cost)) w(`'${e.id}' has a choice set where every choice costs something. Add a free choice.`);
      if (set.every((c) => c.requires)) w(`'${e.id}' has a choice set where every choice has requires; it can show zero choices. Add one with no requires.`);
    });
  });
  all.forEach((e) => choicesOf(e).forEach((c) => {
    const sc = c.stat_check;
    if (!sc) return;
    if (!STAT_KEYS.includes(sc.stat)) w(`'${e.id}' has a stat_check with unknown stat '${sc.stat}'.`);
    if (!(sc.dc in DC_MODIFIERS)) w(`'${e.id}' has a stat_check with unknown dc '${sc.dc}' (use ${Object.keys(DC_MODIFIERS).join("/")}).`);
  }));
  all.forEach((e) => outcomesOf(e).forEach((o) => {
    ["exp", "soul_delta", "gold_delta"].forEach((k) => {
      if (o[k] !== void 0 && typeof o[k] !== "number") w(`'${e.id}' has ${k}: '${o[k]}', which is not a number or a known reward tier.`);
    });
  }));
  const ids = new Set(cgManifest.map((c) => c.id));
  all.forEach((e) => choicesOf(e).forEach((c) => [c.outcome, c.on_success, c.on_failure].forEach((o) => {
    [o?.unlocks?.cg, o?.cg, ...o?.unlocks?.cgs ?? []].filter(Boolean).forEach((id) => {
      if (!ids.has(id)) w(`'${e.id}' references CG '${id}' missing from cg_manifest.`);
    });
  })));
  const tales = story.tales ?? [];
  const byId = new Map(tales.map((t2) => [t2.id, t2]));
  tales.filter((t2) => t2.chain_head).forEach((t2) => {
    const head = byId.get(t2.chain_head);
    if (!head) {
      w(`Tale '${t2.id}' has chain_head '${t2.chain_head}' which doesn't exist.`);
      return;
    }
    if (head.chain_head) w(`Tale '${t2.id}' points at '${head.id}', which is itself a chain member. Point at the first act.`);
    if (head.arc_id || t2.arc_id) w(`Tale '${t2.id}': chains and arc openers shouldn't mix.`);
    if (t2.price != null) w(`Tale '${t2.id}' is a chain member, so its price is ignored. Price only the head.`);
    if (!t2.gate?.flags) w(`Tale '${t2.id}' is a chain member with no flag gate; it can fire before the earlier act.`);
  });
  tales.filter((t2) => !t2.stub && !t2.repeatable && !excludeFlags(t2).length).forEach((t2) => {
    w(`Tale '${t2.id}' has no exclude flag, so it can repeat within a run. Add one (and set it in an outcome), or write repeatable: true.`);
  });
  tales.filter((t2) => t2.arc_id && !t2.gate?.page).forEach((t2) => {
    w(`Arc opener '${t2.id}' has no page window (gate.page). Give it a phase so the opener lane can ramp it up to a deadline.`);
  });
  const randoms = story.random_events ?? [];
  if (world) {
    const { LOCATIONS: LOCATIONS2, PHASES: PHASES2 } = world;
    if (PHASES2) {
      const list = Object.entries(PHASES2);
      list.forEach(([id, win]) => {
        if (badWindow(win)) w(`Phase '${id}' has a bad range ${JSON.stringify(win)} (use [from, to] inside 0..1 with from < to; to may be null).`);
      });
      let reach = 0;
      list.filter(([, win]) => !badWindow(win)).sort((a2, b) => a2[1][0] - b[1][0]).forEach(([id, [from, to]]) => {
        if (from > reach) w(`Phases leave a hole: ${Math.round(reach * 100)}%-${Math.round(from * 100)}% of the run belongs to no phase (before '${id}').`);
        reach = Math.max(reach, to ?? Infinity);
      });
      if (reach !== Infinity) w(`The last phase ends at ${Math.round(reach * 100)}% of the run. Make one open-ended (to: null) so spillover pages have a phase.`);
    }
    Object.entries(LOCATIONS2).forEach(([id, loc]) => {
      if (!loc.window) w(`Location '${id}' has no window [from, to] (fractions of total_pages).`);
      else if (badWindow(loc.window)) w(`Location '${id}' has a bad window ${JSON.stringify(loc.window)} (use [from, to] inside 0..1 with from < to; to may be null).`);
    });
    [...randoms, ...tales].forEach((e) => {
      if (e.zone != null) w(`'${e.id}' has a legacy zone '${[].concat(e.zone).join(",")}', which is ignored. Replace it with phase (or a location).`);
      [].concat(e.phase ?? []).forEach((p3) => {
        if (!PHASES2 || !(p3 in PHASES2)) w(`'${e.id}' has unknown phase '${p3}'.`);
      });
      [["location", e.location], ["discovers", e.discovers]].forEach(([k, id]) => {
        if (id && !(id in LOCATIONS2)) w(`'${e.id}' has unknown ${k} '${id}'.`);
      });
      const loc = LOCATIONS2[e.location];
      if (e.district) {
        if (!loc) w(`'${e.id}' has a district but no valid location.`);
        else if (!loc.districts) w(`'${e.id}': '${e.location}' has no districts.`);
        else if (!loc.districts.includes(e.district)) w(`'${e.id}' has unknown district '${e.district}' for '${e.location}'.`);
      } else if (loc?.pass) {
        w(`'${e.id}' is in city '${e.location}' with no district, so it is gated on entry only (no pass check).`);
      }
    });
    const starvation = (label, ps, pe) => {
      const counts = {};
      let n = 0;
      randoms.filter((e) => !e.location && !e.discovers && e.category !== EVENT_CATEGORY.DISCOVERY && !e.gate?.flags?.length && (e.gate?.page?.min ?? -Infinity) <= (pe ?? Infinity) && (e.gate?.page?.max ?? Infinity) >= ps).forEach((e) => {
        counts[e.category ?? "none"] = (counts[e.category ?? "none"] ?? 0) + 1;
        n++;
      });
      if (n < MIN_GENERIC_PER_PHASE) w(`${label} has ${n} always-eligible generic random events (aim for ${MIN_GENERIC_PER_PHASE}+). By category: ${JSON.stringify(counts)}.`);
    };
    if (PHASES2) {
      Object.keys(PHASES2).forEach((pid) => {
        const r = !badWindow(PHASES2[pid]) ? phaseRange(pid, PHASES2, total) : null;
        if (r) starvation(`Phase '${pid}'`, r.min + 1, r.max == null ? void 0 : r.max - 1);
      });
    }
  }
  randoms.forEach((e) => {
    const cat = e.category;
    if (cat == null) {
      w(`Random event '${e.id}' has no category (${[...EVENT_CATEGORIES].join("/")}).`);
      return;
    }
    if (!EVENT_CATEGORIES.has(cat)) {
      w(`Random event '${e.id}' has unknown category '${cat}'.`);
      return;
    }
    const outs = outcomesOf(e);
    const setFlags = new Set(outs.flatMap(flagsSetBy));
    const choices = choicesOf(e);
    if (cat === EVENT_CATEGORY.DANGER && !outs.some(hurts) && !choices.some((c) => c.cost)) {
      w(`Danger event '${e.id}' has no penalty path (a negative gold/soul/stat delta or a cost).`);
    }
    if (cat === EVENT_CATEGORY.RUMOR) {
      if (choices.some((c) => c.stat_check)) w(`Rumor '${e.id}' has a stat_check; rumors have no checks.`);
      if (outs.some((o) => o.gold_delta || o.soul_delta || o.exp || o.stat_delta)) w(`Rumor '${e.id}' gives or takes a resource; rumors have no rewards.`);
      if (choices.some((c) => !flagsSetBy(c.outcome).length)) w(`Rumor '${e.id}' has a choice that sets no flag (every choice should set its lore flag).`);
      if (!excludeFlags(e).some((f) => setFlags.has(f))) w(`Rumor '${e.id}' does not exclude itself on a flag it sets (one-time).`);
    }
    if (cat === EVENT_CATEGORY.ONE_TIME) {
      if (!excludeFlags(e).length) w(`One-time event '${e.id}' has no exclude flag.`);
      else if (!excludeFlags(e).some((f) => setFlags.has(f))) w(`One-time event '${e.id}' excludes on a flag no outcome sets, so it never stops repeating.`);
    }
    if (cat === EVENT_CATEGORY.DISCOVERY) {
      const loc = world?.LOCATIONS?.[e.discovers];
      if (!e.discovers) w(`Discovery '${e.id}' needs a 'discovers' field naming a location.`);
      else if (loc) {
        if (!setFlags.has(loc.enter)) w(`Discovery '${e.id}' never sets '${loc.enter}'.`);
        if (!setFlags.has(loc.deny)) w(`Discovery '${e.id}' never sets '${loc.deny}'.`);
        if (loc.pass && !setFlags.has(loc.pass)) w(`Discovery '${e.id}' never sets the pass flag '${loc.pass}'.`);
        const ex = excludeFlags(e);
        if (!ex.includes(loc.enter) || !ex.includes(loc.deny)) w(`Discovery '${e.id}' should exclude on '${loc.enter}' or '${loc.deny}' (use { or: [...] }, not two entries).`);
        if (!loc.window && e.phase == null && !e.gate?.page) w(`Discovery '${e.id}': location '${e.discovers}' has no window, so the discovery has no page range.`);
      }
    }
  });
  findGlobalScalingIssues(randoms).forEach(w);
  const flagSet = new Set(all.flatMap((e) => outcomesOf(e).flatMap(flagsSetBy)));
  const used = /* @__PURE__ */ new Map();
  const use = (flag, id) => {
    if (flag && !used.has(flag)) used.set(flag, id);
  };
  [...randoms, ...tales, ...story.arcs ?? []].forEach((e) => {
    flattenFlagUnlocks(e.gate?.flags).forEach((f) => use(f, e.id));
    excludeFlags(e).forEach((f) => use(f, e.id));
  });
  all.forEach((e) => choicesOf(e).forEach((c) => (c.requires?.flags ?? []).forEach((f) => use(f, e.id))));
  used.forEach((id, flag) => {
    if (!flagSet.has(flag)) w(`Flag '${flag}' is read by '${id}' but no outcome ever sets it.`);
  });
}

// src/content/story_builder.js
var TOTAL_PAGES = 100;
var headFree = new Set(TALES.filter((t2) => !t2.chain_head && t2.owned_by_default).map((t2) => t2.id));
var tiers = (e) => resolveTiers(e, REWARD_TIERS);
var prep = (e) => tiers(expandEvent(e, WORLD, TOTAL_PAGES));
var MERCHANT_STORY = {
  id: "merchant_life",
  title: "Merchant Life in Another World",
  total_pages: TOTAL_PAGES,
  phases: PHASES,
  locations: LOCATIONS,
  // Starting resources are rolled per run inside these ranges (a plain number means fixed).
  // Keep Soul's min above the first Soul costs so a bad roll can't end the run early.
  starting_gold: { min: 30, max: 80 },
  starting_soul: { min: 20, max: 30 },
  // Intro variations: one is picked per run. Checkpoints/endpoint carry a page_range; pages are rolled at run start.
  intros: INTROS.map((i) => ({ ...tiers(i), type: i.beat_type })),
  checkpoints: [
    ...[...CHECKPOINTS].sort((a2, b) => a2.page_range.min - b.page_range.min),
    ENDPOINT
  ].map((p3) => ({ ...tiers(p3), type: p3.beat_type })),
  random_events: RANDOM_EVENTS.map((e) => ({ ...prep(e), type: EVENT_TYPE.RANDOM })),
  tales: [
    ...TALES.map((t2) => ({
      icon: "\u{1F4D6}",
      ...prep(t2),
      ...t2.chain_head && headFree.has(t2.chain_head) ? { owned_by_default: true } : {},
      type: EVENT_TYPE.TALE
    })),
    ...ARCS.map((a2) => ({ icon: "\u{1F4D6}", ...prep(a2.opener), type: EVENT_TYPE.ARC }))
  ],
  arcs: ARCS.map(({ opener: opener2, ...arc }) => ({ ...expandEvent(arc, WORLD, TOTAL_PAGES), chapter_content: arc.chapter_content.map((c) => ({ ...tiers(c), type: EVENT_TYPE.ARC })) })),
  // eslint-disable-line no-unused-vars
  endings: ENDINGS,
  epilogues: EPILOGUES,
  failure_endings: FAILURE_ENDINGS
};
validateStory(MERCHANT_STORY, CG_MANIFEST, WORLD);

// src/content/index.js
var STORY = MERCHANT_STORY;

// src/core/store/runState.js
var INITIAL_RUN_STATE = {
  current_page: 1,
  intro_id: null,
  // which intro variation this run uses
  phase_pages: {},
  // rolled page for each checkpoint/endpoint (saved with the run)
  run_phases: [],
  // derived from the two fields above; rebuilt on resume, never saved
  run_loading: false,
  // true while the loading screen plays after Start Run
  host_name: "",
  // random per run (rollName); the profile name is player_name
  active_campaign: null,
  stats: { cha: 2, str: 2, int: 2, vit: 2 },
  // overwritten by rollStats()
  gold: 50,
  soul_essence: 0,
  soul_zero_warning: false,
  // true = Soul was 0 when the last page ended; 0 again next page = game over
  level: 1,
  exp: 0,
  pending_stat_points: 0,
  // integrity: 0, // morality system deferred. Re-add here (-100..+100) when it returns.
  world_flags: [],
  pacing: { consecutive_random_events: 0, consecutive_tales: 0 },
  random_event_cooldowns: {},
  active_arc: null,
  arc_states: {},
  arc_cooldowns: {},
  arc_global_cooldown_until: 0,
  current_event: null,
  event_history: [],
  current_page_history: [],
  pending_roll_result: null,
  game_over: null,
  current_ending: null,
  current_epilogues: [],
  current_failure_ending: null,
  current_run_gems_earned: 0,
  run_score: 0
};
var createRunState = () => structuredClone(INITIAL_RUN_STATE);

// src/core/systems/helpers/lifetimeHelpers.js
var INITIAL_LIFETIME = { score: 0, soul: 0, gold: 0, best_score: 0, best_soul: 0, best_gold: 0 };
function sumRunGains(history = []) {
  let soul = 0, gold = 0;
  for (const e of history ?? []) {
    if ((e.soul_delta ?? 0) > 0) soul += e.soul_delta;
    if ((e.gold_delta ?? 0) > 0) gold += e.gold_delta;
  }
  return { soul, gold };
}
function addFinishedRun(lifetime, { score = 0, soul = 0, gold = 0 }) {
  const l = { ...INITIAL_LIFETIME, ...lifetime ?? {} };
  return {
    score: l.score + score,
    soul: l.soul + soul,
    gold: l.gold + gold,
    best_score: Math.max(l.best_score, score),
    best_soul: Math.max(l.best_soul, soul),
    best_gold: Math.max(l.best_gold, gold)
  };
}

// src/core/systems/helpers/phaseHelpers.js
var randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
function rollPhasePages(story) {
  const pages = {};
  let prev = 1;
  for (const cp of story.checkpoints) {
    const r = cp.page_range ?? { min: cp.page ?? prev, max: cp.page ?? prev };
    const lo = Math.max(r.min, prev);
    const hi = Math.max(lo, r.max);
    pages[cp.id] = randInt(lo, hi);
    prev = pages[cp.id];
  }
  return pages;
}
function buildRunPhases(story, introId2, pages) {
  const intro = story.intros.find((i) => i.id === introId2) ?? story.intros[0];
  return [
    { ...intro, page: 1 },
    ...story.checkpoints.map((c) => ({ ...c, page: pages?.[c.id] ?? c.page_range?.min ?? c.page ?? 1 }))
  ];
}

// src/core/systems/helpers/playerGen.js
var randInt2 = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
function rollValue(v, fallback, label) {
  if (typeof v === "number" && Number.isFinite(v)) return Math.round(v);
  if (v && Number.isFinite(v.min) && Number.isFinite(v.max)) {
    return randInt2(Math.round(Math.min(v.min, v.max)), Math.round(Math.max(v.min, v.max)));
  }
  console.warn(`rollStartingResources: story.${label} is missing or invalid; using defaults.`);
  return randInt2(fallback.min, fallback.max);
}
var rollStartingResources = (story) => ({
  gold: rollValue(story?.starting_gold, START_RESOURCE_DEFAULTS.gold, "starting_gold"),
  soul: rollValue(story?.starting_soul, START_RESOURCE_DEFAULTS.soul, "starting_soul")
});

// src/core/systems/gates/conditionGates.js
function resolveFlagGate(gateFlags, worldFlags) {
  if (!gateFlags || gateFlags.length === 0) return true;
  return gateFlags.every((e) => {
    if (e.or) return e.or.some((f) => worldFlags.includes(f));
    if (e.and) return e.and.every((f) => worldFlags.includes(f));
    return worldFlags.includes(e.flag);
  });
}
function resolveSoulGate(g, soul) {
  if (!g) return true;
  if (g.min != null && soul < g.min) return false;
  if (g.max != null && soul > g.max) return false;
  return true;
}
function resolvePageGate(g, page) {
  if (!g) return true;
  if (g.min != null && page < g.min) return false;
  if (g.max != null && page > g.max) return false;
  return true;
}
var isSoulGateSet = (g) => !!g && (g.min != null || g.max != null);

// src/core/systems/helpers/textHelpers.js
var PATTERN = /\{(\w+)\}/g;
function resolveNodeText(baseText, variants, worldFlags) {
  if (variants) {
    for (const v of variants) if (resolveFlagGate(v.flags, worldFlags)) return v.text;
  }
  return baseText;
}
function interpolateText(text, vars = {}) {
  if (!text) return text;
  return text.replace(PATTERN, (m, k) => vars[k] != null ? String(vars[k]) : m);
}
function buildVars(run, extra = null) {
  return {
    gold: run.gold,
    soul_essence: run.soul_essence,
    player_name: run.player_name,
    host_name: run.host_name || run.player_name,
    cha: run.stats.cha,
    str: run.stats.str,
    int: run.stats.int,
    vit: run.stats.vit,
    ...extra ?? {}
  };
}

// src/core/systems/helpers/eventHelpers.js
function isExcluded(exclude, worldFlags, soulEssence) {
  if (!exclude) return false;
  if (exclude.flags?.length && resolveFlagGate(exclude.flags, worldFlags)) return true;
  if (isSoulGateSet(exclude.soul) && resolveSoulGate(exclude.soul, soulEssence)) return true;
  return false;
}
var hasNodeGraph = (e) => Array.isArray(e?.nodes) && e.nodes.length > 0;
function allEvents(campaign) {
  return [
    ...campaign.random_events ?? [],
    ...campaign.tales ?? [],
    ...(campaign.arcs ?? []).flatMap((a2) => a2.chapter_content ?? []),
    ...campaign.intros ?? [],
    ...campaign.checkpoints ?? []
  ];
}
var findNodeSource = (id, campaign) => allEvents(campaign).find((e) => e.id === id && hasNodeGraph(e)) ?? null;
function findOwningArcId(eventId, campaign) {
  const arc = (campaign.arcs ?? []).find((a2) => (a2.chapter_content ?? []).some((c) => c.id === eventId));
  return arc?.id ?? null;
}
function canAfford(cost, gold, soul) {
  if (!cost) return true;
  return gold >= (cost.gold ?? 0) && soul >= (cost.soul ?? 0);
}
function filterChoicesByRequires(choices, worldFlags, stats, soulEssence) {
  if (!choices) return [];
  return choices.filter((c) => {
    const flagsOk = !c.requires?.flags?.length || c.requires.flags.every((f) => worldFlags.includes(f));
    const statsOk = !c.requires?.stats || Object.entries(c.requires.stats).every(([s2, min]) => (stats[s2] ?? 0) >= min);
    return flagsOk && statsOk && resolveSoulGate(c.requires?.soul, soulEssence);
  });
}
function flattenNode(source, nodeId, worldFlags, stats, soulEssence) {
  const node = source.nodes.find((n) => n.id === nodeId) ?? source.nodes[0];
  return {
    id: source.id,
    type: source.type,
    title: source.title,
    node_image: node.image ?? null,
    node_cg: node.cg ?? null,
    node_id: node.id,
    text: resolveNodeText(node.text, node.text_variants, worldFlags),
    choices: filterChoicesByRequires(node.choices, worldFlags, stats, soulEssence)
  };
}
function isExitTarget(sourceId, targetNodeId, campaign) {
  if (!targetNodeId) return true;
  const source = findNodeSource(sourceId, campaign);
  if (!source) return true;
  const node = source.nodes.find((n) => n.id === targetNodeId);
  if (!node) {
    console.warn(`isExitTarget: '${sourceId}' has no node '${targetNodeId}'.`);
    return true;
  }
  return !!node.exit;
}

// src/core/systems/endingMatcher.js
var FIELDS = ["reason", "flags_required", "flags_excluded", "min_cha", "max_cha", "min_str", "max_str", "min_int", "max_int", "min_vit", "max_vit", "min_gold", "max_gold", "min_soul_essence", "max_soul_essence"];
var specificity = (c) => c ? FIELDS.filter((f) => c[f] != null && !(Array.isArray(c[f]) && c[f].length === 0)).length : 0;
function matchesCondition(c, s2, reason = null) {
  if (!c) return true;
  if (reason != null && c.reason != null && c.reason !== reason) return false;
  if (c.flags_required?.length && !c.flags_required.every((f) => s2.world_flags.includes(f))) return false;
  if (c.flags_excluded?.length && c.flags_excluded.some((f) => s2.world_flags.includes(f))) return false;
  for (const k of ["cha", "str", "int", "vit"]) {
    if (c[`min_${k}`] != null && s2.stats[k] < c[`min_${k}`]) return false;
    if (c[`max_${k}`] != null && s2.stats[k] > c[`max_${k}`]) return false;
  }
  if (c.min_gold != null && s2.gold < c.min_gold) return false;
  if (c.max_gold != null && s2.gold > c.max_gold) return false;
  if (c.min_soul_essence != null && s2.soul_essence < c.min_soul_essence) return false;
  if (c.max_soul_essence != null && s2.soul_essence > c.max_soul_essence) return false;
  return true;
}
function findBestMatch(pool, state, reason = null) {
  let best = null, bestSpec = -1;
  for (const e of pool ?? []) {
    if (!matchesCondition(e.condition, state, reason)) continue;
    const sp = specificity(e.condition);
    if (sp > bestSpec) {
      best = e;
      bestSpec = sp;
    }
  }
  return best;
}
var findAllMatches = (pool, state) => (pool ?? []).filter((e) => matchesCondition(e.condition, state));

// src/core/systems/queries/leaderboardQueries.js
function makeLeaderboardEntry({ playerName, hostName = null, difficulty, pageReached, resultType, resultId, finalScore }) {
  return {
    id: `run_${Date.now()}`,
    player_name: playerName,
    host_name: hostName,
    difficulty,
    score: finalScore,
    page_reached: pageReached,
    result_type: resultType,
    result_id: resultId,
    date: (/* @__PURE__ */ new Date()).toISOString()
  };
}

// src/core/systems/formulas/pointFormulas.js
var POINTS_CONFIG = {
  random_event: { narrative: 1, success: 3, criticalSuccess: 5, failure: 0 },
  tale: { narrative: 2, success: 6, criticalSuccess: 10, failure: 1 },
  arc: { narrative: 4, success: 12, criticalSuccess: 20, failure: 2 },
  main_intro: { narrative: 5, success: 8, criticalSuccess: 12, failure: 3 },
  main_checkpoint: { narrative: 8, success: 12, criticalSuccess: 18, failure: 4 },
  main_endpoint: { narrative: 15, success: 20, criticalSuccess: 30, failure: 8 }
};
var BONUS_CHAPTER_COMPLETE = 25;
var BONUS_ARC_COMPLETE = 50;
var BONUS_CG_UNLOCK = 10;
var DEFAULT_ENDING_POINTS = 30;
var EPILOGUE_POINTS = 15;
var DEFAULT_FAILURE_POINTS = 15;
var DIFFICULTY_MULTIPLIER = { 1: 1, 2: 1.5, 3: 2 };
var GEM_CONVERSION_RATE = 100;
function computeChoicePoints(eventType, rollResult) {
  const t2 = POINTS_CONFIG[eventType];
  if (!t2) return 0;
  if (!rollResult) return t2.narrative;
  if (rollResult.outcome === "critical_success") return t2.criticalSuccess;
  if (rollResult.outcome === "success") return t2.success;
  if (rollResult.outcome === "critical_failure") return 0;
  return t2.failure;
}
function computeChoiceBonuses(chapterComplete, arcComplete, newCgCount) {
  return (chapterComplete ? BONUS_CHAPTER_COMPLETE : 0) + (arcComplete ? BONUS_ARC_COMPLETE : 0) + BONUS_CG_UNLOCK * newCgCount;
}
var getEndingPoints = (e) => e?.points ?? DEFAULT_ENDING_POINTS;
var getFailurePoints = (e) => e?.points ?? DEFAULT_FAILURE_POINTS;
var getDifficultyMultiplier = (d) => DIFFICULTY_MULTIPLIER[d] ?? 1;
var pointsToGems = (points) => Math.floor(points / GEM_CONVERSION_RATE);

// src/core/systems/pageAdvancer.js
var NOOP = { outcome: "noop", updates: {} };
function buildGameOver(state, fallback) {
  const reason = GAME_OVER_REASON.SOUL_DEPLETED;
  const failure = findBestMatch(state.active_campaign.failure_endings, state, reason) ?? fallback?.defaultFailureEnding ?? null;
  const score = state.run_score + Math.round(getFailurePoints(failure) * getDifficultyMultiplier(state.difficulty));
  const gems = pointsToGems(score);
  const seen = [...state.seen_endings];
  if (failure?.id && !seen.includes(failure.id)) seen.push(failure.id);
  return {
    outcome: "game_over",
    updates: {
      run_score: score,
      current_run_gems_earned: gems,
      gems: state.gems + gems,
      current_failure_ending: failure,
      game_over: { reason, page: state.current_page },
      current_event: null,
      pending_roll_result: null,
      current_page_history: [],
      leaderboard: [...state.leaderboard, makeLeaderboardEntry({
        playerName: state.player_name,
        hostName: state.host_name,
        difficulty: state.difficulty,
        pageReached: state.current_page,
        resultType: "game_over",
        resultId: failure?.id ?? reason,
        finalScore: score
      })],
      seen_endings: seen
    }
  };
}
function advancePage(state, pc, fallback) {
  if (state.game_over) return { outcome: "game_over", updates: {} };
  const ev2 = state.current_event;
  if (!ev2?.answered) return NOOP;
  const campaign = state.active_campaign;
  const history = state.event_history;
  const last = history.length ? history[history.length - 1] : null;
  const source = last?.goto ? findNodeSource(last.id, campaign) : null;
  const nextNode = source?.nodes?.find((n) => n.id === last.goto) ?? null;
  if (nextNode && !nextNode.exit) {
    const hopped = flattenNode(source, nextNode.id, state.world_flags, state.stats, state.soul_essence);
    hopped.text = interpolateText(hopped.text, buildVars(state));
    if (ev2.arc_id != null) {
      hopped.arc_id = ev2.arc_id;
      hopped.chapter = ev2.chapter;
      hopped.auto_chapter_complete = ev2.auto_chapter_complete;
    }
    return { outcome: "node_hopped", updates: { current_event: hopped, pending_roll_result: null } };
  }
  const sourceArcId = last ? findOwningArcId(last.id, campaign) : null;
  const autoComplete = !!ev2.auto_chapter_complete;
  let activeArc = state.active_arc;
  let arcStates = null;
  let arcCooldownUntil = state.arc_global_cooldown_until;
  if (last && sourceArcId && (last.chapter_complete || last.arc_complete || last.arc_end || autoComplete)) {
    const prev = state.arc_states[sourceArcId] ?? {};
    const done2 = last.arc_complete || last.arc_end;
    arcStates = {
      ...state.arc_states,
      [sourceArcId]: {
        ...prev,
        unlocked: true,
        unlock_page: prev.unlock_page ?? state.current_page,
        current_chapter: done2 ? prev.current_chapter ?? 0 : (prev.current_chapter ?? 0) + 1,
        last_chapter_end_page: state.current_page,
        completed: !!last.arc_complete,
        abandoned: !!last.arc_end
      }
    };
    activeArc = done2 ? null : sourceArcId;
    if (done2) arcCooldownUntil = state.current_page + pc.arcGlobalCooldownPages;
  }
  const arcPatch = {
    active_arc: activeArc,
    arc_global_cooldown_until: arcCooldownUntil,
    ...arcStates ? { arc_states: arcStates } : {}
  };
  const prevType = ev2.type;
  const prevId = ev2.id;
  const resolvedCp = state.run_phases.find((c) => c.id === prevId) ?? null;
  if (resolvedCp?.type === EVENT_TYPE.ENDPOINT) {
    const ending = findBestMatch(campaign.endings, state) ?? fallback?.defaultEnding ?? null;
    const subs = findAllMatches(campaign.epilogues ?? [], state);
    const mult = getDifficultyMultiplier(state.difficulty);
    const score = state.run_score + Math.round(getEndingPoints(ending) * mult) + Math.round(subs.length * EPILOGUE_POINTS * mult);
    const gems = pointsToGems(score);
    const seen = [...state.seen_endings];
    [ending, ...subs].forEach((e) => {
      if (e?.id && !seen.includes(e.id)) seen.push(e.id);
    });
    return {
      outcome: "ending",
      updates: {
        current_event: null,
        pending_roll_result: null,
        current_page_history: [],
        current_ending: ending,
        current_epilogues: subs,
        current_run_gems_earned: gems,
        run_score: score,
        gems: state.gems + gems,
        playthroughs_completed: state.playthroughs_completed + 1,
        lifetime: addFinishedRun(state.lifetime, { score, ...sumRunGains(history) }),
        leaderboard: [...state.leaderboard, makeLeaderboardEntry({
          playerName: state.player_name,
          hostName: state.host_name,
          difficulty: state.difficulty,
          pageReached: state.current_page,
          resultType: "ending",
          resultId: ending?.id ?? null,
          finalScore: score
        })],
        seen_endings: seen,
        ...arcPatch
      }
    };
  }
  let soulWarning = false;
  if (state.soul_essence <= 0) {
    if (state.soul_zero_warning) return buildGameOver(state, fallback);
    soulWarning = true;
  }
  const done = new Set(history.map((h2) => h2.id));
  const nextCp = state.run_phases.find((c) => !done.has(c.id));
  const holdPage = !!resolvedCp && !!nextCp && nextCp.page <= state.current_page;
  const newPage = holdPage ? state.current_page : state.current_page + 1;
  const isRandom = prevType === EVENT_TYPE.RANDOM;
  const isTale = prevType === EVENT_TYPE.TALE;
  const cooldowns = { ...state.random_event_cooldowns };
  if (isRandom && prevId) cooldowns[prevId] = state.current_page;
  return {
    outcome: "continue",
    updates: {
      current_page: newPage,
      current_event: null,
      pending_roll_result: null,
      current_page_history: [],
      soul_zero_warning: soulWarning,
      pacing: {
        consecutive_random_events: isRandom ? state.pacing.consecutive_random_events + 1 : 0,
        consecutive_tales: isTale ? state.pacing.consecutive_tales + 1 : 0
      },
      random_event_cooldowns: cooldowns,
      ...arcPatch
    }
  };
}

// src/core/systems/helpers/progressHelpers.js
function progressOf(state) {
  const total = Math.max(1, state.active_campaign?.total_pages ?? 1);
  return Math.min(state.current_page, total) / total;
}
function phaseWeights(progress, phases2, blend = 0) {
  const list = Object.entries(phases2 ?? {}).sort((a2, b) => a2[1][0] - b[1][0]);
  if (!list.length) return {};
  let idx = 0;
  list.forEach(([, win], i) => {
    if (progress >= win[0]) idx = i;
  });
  const half = (blend ?? 0) / 2;
  if (half > 0) {
    for (let i = 1; i < list.length; i++) {
      const boundary = list[i][1][0];
      if (progress > boundary - half && progress < boundary + half) {
        const t2 = (progress - (boundary - half)) / (2 * half);
        return { [list[i - 1][0]]: 1 - t2, [list[i][0]]: t2 };
      }
    }
  }
  return { [list[idx][0]]: 1 };
}

// src/core/systems/queries/anthologyQueries.js
var isOwned = (item, purchased) => !!item.owned_by_default || purchased.includes(item.id) || !!item.chain_head && purchased.includes(item.chain_head);

// src/core/systems/eventScheduler.js
var TALE_BUCKET = "tale";
var categoryOf = (e) => EVENT_CATEGORIES.has(e.category) ? e.category : EVENT_CATEGORY.FILLER;
function checkCheckpoint(state, pc) {
  const c = state.active_campaign;
  const phases2 = state.run_phases;
  const done = new Set(state.event_history.map((h2) => h2.id));
  const next = phases2.find((cp) => !done.has(cp.id));
  if (!next || next.page > state.current_page) return null;
  const isLast = next === phases2[phases2.length - 1];
  if (isLast && (state.active_arc || hasPendingArcStart(state)) && state.current_page <= c.total_pages + pc.spilloverMax) return null;
  return next;
}
function hasPendingArcStart(state) {
  return state.active_campaign.arcs.some((arc) => {
    if (!isOwned(arc, state.purchased_arcs)) return false;
    const as = state.arc_states[arc.id] ?? {};
    if (as.completed || as.abandoned || (as.current_chapter ?? 0) > 0) return false;
    if (!arc.gate?.flags?.length) return false;
    return resolveFlagGate(arc.gate.flags, state.world_flags) && !isExcluded(arc.exclude, state.world_flags, state.soul_essence);
  });
}
var arcOwned = (state, arcId) => {
  const arc = state.active_campaign.arcs.find((a2) => a2.id === arcId);
  return !!arc && isOwned(arc, state.purchased_arcs);
};
function evaluateGate(gate, state) {
  if (!gate) return true;
  const statsOk = !gate.stats || Object.entries(gate.stats).every(([s2, min]) => (state.stats[s2] ?? 0) >= min);
  return statsOk && resolveFlagGate(gate.flags, state.world_flags) && resolveSoulGate(gate.soul, state.soul_essence) && resolvePageGate(gate.page, state.current_page);
}
function getEligibleTales(state) {
  return state.active_campaign.tales.filter((t2) => {
    if (t2.arc_id) return false;
    if (!isOwned(t2, state.purchased_tales)) return false;
    if (state.current_event?.id === t2.id) return false;
    return evaluateGate(t2.gate, state) && !isExcluded(t2.exclude, state.world_flags, state.soul_essence);
  });
}
function getEligibleOpeners(state) {
  return state.active_campaign.tales.filter((t2) => {
    if (!t2.arc_id || !arcOwned(state, t2.arc_id)) return false;
    if (!isOwned(t2, state.purchased_tales)) return false;
    if (state.current_event?.id === t2.id) return false;
    return evaluateGate(t2.gate, state) && !isExcluded(t2.exclude, state.world_flags, state.soul_essence);
  });
}
function eligibleRandoms(state, pc, ignoreCooldown = false) {
  return state.active_campaign.random_events.filter((e) => {
    const last = state.random_event_cooldowns[e.id];
    const cooled = ignoreCooldown || last == null || state.current_page - last > pc.randomEventCooldown;
    return cooled && evaluateGate(e.gate, state) && !isExcluded(e.exclude, state.world_flags, state.soul_essence);
  });
}
var pickWeighted = (list, rng = Math.random) => {
  const total = list.reduce((s2, e) => s2 + (e.weight ?? 1), 0);
  let roll = rng() * total;
  for (const e of list) {
    roll -= e.weight ?? 1;
    if (roll < 0) return e;
  }
  return list[list.length - 1];
};
function pickByShare(buckets, shares, rng = Math.random) {
  const names = Object.keys(buckets).filter((n) => buckets[n]?.length);
  if (!names.length) return null;
  const weights = names.map((n) => Math.max(0, shares?.[n] ?? 0));
  let total = weights.reduce((a2, b) => a2 + b, 0);
  if (total <= 0) {
    weights.fill(1);
    total = names.length;
  }
  let roll = rng() * total;
  for (let i = 0; i < names.length; i++) {
    roll -= weights[i];
    if (roll < 0) return names[i];
  }
  return names[names.length - 1];
}
function pickScoped(list, pc, rng = Math.random) {
  const loc = list.filter((e) => e.location);
  const gen = list.filter((e) => !e.location);
  const pickLocation = () => {
    const ids = [...new Set(loc.map((e) => e.location))];
    const id = ids[Math.floor(rng() * ids.length)];
    return pickWeighted(loc.filter((e) => e.location === id), rng);
  };
  if (loc.length && gen.length) return rng() * 100 < (pc.locationShare ?? 50) ? pickLocation() : pickWeighted(gen, rng);
  return loc.length ? pickLocation() : pickWeighted(gen, rng);
}
function sharesFor(state, pc) {
  const weights = Object.entries(phaseWeights(progressOf(state), state.active_campaign.phases, pc.phaseBlend));
  if (!weights.length) return pc.phaseShares?.default ?? {};
  const out = {};
  weights.forEach(([id, wt]) => {
    Object.entries(pc.phaseShares?.[id] ?? pc.phaseShares?.default ?? {}).forEach(([k, v]) => {
      out[k] = (out[k] ?? 0) + v * wt;
    });
  });
  return out;
}
function bucketize(randoms, tales) {
  const b = {};
  randoms.forEach((e) => {
    const cat = categoryOf(e);
    if (cat === EVENT_CATEGORY.DISCOVERY) return;
    (b[cat] ??= []).push(e);
  });
  if (tales?.length) b[TALE_BUCKET] = tales;
  return b;
}
function draw(state, pc, buckets) {
  const name = pickByShare(buckets, sharesFor(state, pc));
  if (!name) return null;
  return name === TALE_BUCKET ? pickWeighted(buckets[name]) : pickScoped(buckets[name], pc);
}
function rollLane(list, chanceOf, rng = Math.random) {
  if (!list?.length) return null;
  const ps = list.map((e) => Math.min(1, Math.max(0, chanceOf(e))));
  const miss = ps.reduce((m, p3) => m * (1 - p3), 1);
  if (!(rng() < 1 - miss)) return null;
  const total = ps.reduce((a2, b) => a2 + b, 0);
  let roll = rng() * total;
  for (let i = 0; i < list.length; i++) {
    roll -= ps[i];
    if (roll < 0) return list[i];
  }
  return list[list.length - 1];
}
function discoveryChance(e, page, lane) {
  const start = e.gate?.page?.min ?? 2;
  const age = Math.max(0, page - start);
  return Math.min(lane.cap ?? 0.5, (lane.base ?? 0) + (lane.step ?? 0) * age);
}
function pickDiscoveryLane(state, pc, rng = Math.random) {
  const lane = pc.discoveryLane;
  if (!lane) return null;
  const discoveries = state.active_campaign.random_events.filter((e) => e.category === EVENT_CATEGORY.DISCOVERY);
  if (!discoveries.length) return null;
  let last = null;
  discoveries.forEach((e) => {
    const p3 = state.random_event_cooldowns[e.id];
    if (p3 != null && (last == null || p3 > last)) last = p3;
  });
  if (last != null && state.current_page - last < (lane.gapPages ?? 0)) return null;
  const due = eligibleRandoms(state, pc).filter((e) => e.category === EVENT_CATEGORY.DISCOVERY);
  return rollLane(due, (e) => discoveryChance(e, state.current_page, lane), rng);
}
function openerChance(t2, page, total, lane) {
  const base2 = lane.base ?? 0;
  const start = t2.gate?.page?.min ?? 2;
  const end = t2.gate?.page?.max ?? total;
  if (page >= end) return 1;
  const span = Math.max(1, end - start);
  return Math.min(1, base2 + (1 - base2) * Math.max(0, page - start) / span);
}
function pickOpenerLane(state, pc, rng = Math.random) {
  const lane = pc.openerLane;
  if (!lane) return null;
  return rollLane(getEligibleOpeners(state), (t2) => openerChance(t2, state.current_page, state.active_campaign.total_pages, lane), rng);
}
var laneEvent = (state, pc) => pickOpenerLane(state, pc) ?? pickDiscoveryLane(state, pc);
function getRandomEventOnly(state, pc, fallback) {
  return pickDiscoveryLane(state, pc) ?? draw(state, pc, bucketize(eligibleRandoms(state, pc), null)) ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), null)) ?? fallback.poolEmptyEvent;
}
var chapterAt = (arc, i) => arc?.chapter_content && i >= 0 && i < arc.chapter_content.length ? arc.chapter_content[i] : null;
var minGap = (arc, i) => arc?.chapter_min_gaps?.[i] ?? 0;
function gapFor(state, pc, arc, ch, arcState) {
  const spill = state.current_page > state.active_campaign.total_pages;
  const required = spill ? pc.spilloverGap : minGap(arc, ch);
  const ref = ch === 0 ? arcState.gate_met_page : arcState.last_chapter_end_page;
  const since = ref != null ? state.current_page - ref : Infinity;
  return { required, since };
}
function midArc(state, pc, fallback) {
  const arc = state.active_campaign.arcs.find((a2) => a2.id === state.active_arc);
  const as = state.arc_states[state.active_arc] ?? {};
  const ch = as.current_chapter ?? 0;
  const { required, since } = gapFor(state, pc, arc, ch, as);
  if (since >= Math.max(required, 1)) {
    const next = chapterAt(arc, ch);
    if (next) return { event: next, isStubChapter: !!next.stub, arcId: state.active_arc };
  }
  return { event: getRandomEventOnly(state, pc, fallback) };
}
function scanArcStarts(state, pc) {
  const eligible = [];
  const patches = [];
  if (state.current_page >= state.arc_global_cooldown_until) {
    for (const arc2 of state.active_campaign.arcs) {
      if (!isOwned(arc2, state.purchased_arcs)) continue;
      const as = state.arc_states[arc2.id] ?? {};
      if (as.completed || as.abandoned) continue;
      const ch = as.current_chapter ?? 0;
      if (ch >= arc2.chapters) continue;
      const lost = state.arc_cooldowns[arc2.id];
      if (lost != null && state.current_page - lost < pc.arcCooldownPages) continue;
      if (ch === 0 && (!evaluateGate(arc2.gate, state) || isExcluded(arc2.exclude, state.world_flags, state.soul_essence))) continue;
      const { required, since } = gapFor(state, pc, arc2, ch, as);
      if (since < required) continue;
      if (ch === 0 && as.gate_met_page == null) {
        patches.push({ arc_id: arc2.id, page: state.current_page });
        continue;
      }
      if (chapterAt(arc2, ch)) eligible.push(arc2);
    }
  }
  let arc = null;
  let losers = null;
  if (eligible.length) {
    arc = eligible[Math.floor(Math.random() * eligible.length)];
    losers = eligible.length > 1 ? eligible.filter((a2) => a2 !== arc).map((a2) => a2.id) : null;
  }
  return { arc, losers, patches };
}
function startArc(state, scan) {
  const ch = state.arc_states[scan.arc.id]?.current_chapter ?? 0;
  const event = chapterAt(scan.arc, ch);
  return { event, isStubChapter: !!event.stub, arcId: scan.arc.id, arcLosers: scan.losers, arcGateMetPatches: scan.patches.length ? scan.patches : null };
}
var plain = (event, patches) => ({ event, isStubChapter: !!event.stub, arcId: null, arcLosers: null, arcGateMetPatches: patches?.length ? patches : null });
function pickNormal(state, pc, fallback, patches) {
  const tales = state.pacing.consecutive_tales < pc.maxConsecutiveTales ? getEligibleTales(state) : [];
  const event = draw(state, pc, bucketize(eligibleRandoms(state, pc), tales)) ?? draw(state, pc, bucketize(eligibleRandoms(state, pc, true), tales)) ?? fallback.poolEmptyEvent;
  return plain(event, patches);
}
function getWeightedPoolEvent(state, pc, fallback) {
  if (state.active_arc) return midArc(state, pc, fallback);
  const scan = scanArcStarts(state, pc);
  if (scan.arc) return startArc(state, scan);
  const lane = laneEvent(state, pc);
  if (lane) return plain(lane, scan.patches);
  return pickNormal(state, pc, fallback, scan.patches);
}
function resolveNextEvent(state, pc, fallback) {
  const cp = checkCheckpoint(state, pc);
  if (cp) return { event: cp };
  if (state.active_arc) return midArc(state, pc, fallback);
  const scan = scanArcStarts(state, pc);
  if (scan.arc) return startArc(state, scan);
  const lane = laneEvent(state, pc);
  if (lane) return plain(lane, scan.patches);
  if (state.pacing.consecutive_random_events >= pc.maxConsecutiveRandom) {
    const tales = getEligibleTales(state);
    if (tales.length) return plain(pickWeighted(tales), scan.patches);
  }
  return pickNormal(state, pc, fallback, scan.patches);
}

// src/core/systems/eventPresenter.js
function buildRuntimeEvent(scheduled, state, fallback) {
  const so = scheduled.event;
  const f = (choices) => filterChoicesByRequires(choices, state.world_flags, state.stats, state.soul_essence);
  let ev2;
  if (so.stub && fallback?.fallbackStub) {
    const s2 = fallback.fallbackStub;
    ev2 = { id: so.id, type: so.type, title: s2.title, text: s2.text, image: s2.image ?? null, choices: f(s2.choices) };
  } else if (hasNodeGraph(so)) {
    ev2 = flattenNode(so, "start", state.world_flags, state.stats, state.soul_essence);
  } else {
    ev2 = { id: so.id, type: so.type, title: so.title, text: resolveNodeText(so.text, so.text_variants, state.world_flags), image: so.image ?? null, choices: f(so.choices) };
  }
  if (so.chapter != null) {
    ev2.arc_id = scheduled.arcId;
    ev2.chapter = so.chapter;
    ev2.auto_chapter_complete = !!scheduled.isStubChapter;
  }
  ev2.text = interpolateText(ev2.text, buildVars(state));
  return ev2;
}

// src/core/systems/gameEngine.js
function advanceEngine(state, pacingConfig, fallback) {
  if (state.game_over || state.current_ending || state.current_failure_ending) return null;
  if (state.current_event) return null;
  const scheduled = resolveNextEvent(state, pacingConfig, fallback);
  if (!scheduled?.event) return null;
  const updates = { current_event: buildRuntimeEvent(scheduled, state, fallback), pending_roll_result: null };
  if (updates.current_event.arc_id) updates.active_arc = updates.current_event.arc_id;
  if (scheduled.arcLosers?.length) {
    updates.arc_cooldowns = { ...state.arc_cooldowns };
    scheduled.arcLosers.forEach((id) => {
      updates.arc_cooldowns[id] = state.current_page;
    });
  }
  if (scheduled.arcGateMetPatches?.length) {
    updates.arc_states = { ...state.arc_states };
    scheduled.arcGateMetPatches.forEach(({ arc_id, page }) => {
      updates.arc_states[arc_id] = { ...updates.arc_states[arc_id] ?? {}, gate_met_page: page };
    });
  }
  return updates;
}

// src/core/systems/formulas/statFormulas.js
function getBaseSuccessPercent(statValue, config) {
  const rawBase = config.intercept + statValue * config.rate;
  const cappedBase = Math.min(config.softCap, rawBase);
  let overcapBonus = 0;
  if (statValue > config.hardCap) {
    overcapBonus = Math.floor((statValue - config.hardCap) / config.overcapStep) * config.overcapRate;
  }
  return { basePercent: Math.min(90, cappedBase + overcapBonus), cappedBase, overcapBonus };
}

// src/core/systems/checkResolver.js
var DevRollMode = { OFF: "off", ALWAYS_PASS: "always_pass", ALWAYS_FAIL: "always_fail", FIXED: "fixed" };
function resolveCheck({ statValue, dcTier, currentPage, totalPages, eventType, difficulty = 1, config, devMode = DevRollMode.OFF, devFixedRollD20 = 10 }) {
  const { basePercent, overcapBonus } = getBaseSuccessPercent(statValue, config.statBase);
  const dcMod = config.dcModifiers[dcTier] ?? 0;
  const pageMod = Math.min(currentPage, totalPages) / Math.max(1, totalPages) * config.pageScaleMaxPenalty;
  const typeMod = config.eventTypeModifiers[eventType] ?? 0;
  const diffMod = config.difficultyModifiers?.[difficulty] ?? 0;
  const finalPercent = basePercent / 100 + dcMod + pageMod + typeMod + diffMod;
  const threshold = Math.min(config.probCeiling - 0.05, Math.max(config.probFloorDefault + 0.01, finalPercent));
  let roll;
  if (devMode === DevRollMode.ALWAYS_PASS) roll = 0.97;
  else if (devMode === DevRollMode.ALWAYS_FAIL) roll = 0.02;
  else if (devMode === DevRollMode.FIXED) roll = devFixedRollD20 / 20;
  else roll = Math.random();
  let outcome;
  if (roll > 0.95) outcome = "critical_success";
  else if (roll < config.probFloorDefault) outcome = "critical_failure";
  else if (roll >= 1 - threshold) outcome = "success";
  else outcome = "failure";
  return {
    roll: Math.round(roll * 100),
    success_chance: Math.round(threshold * 100),
    dc: dcTier,
    outcome,
    _debug: { base: Math.round(basePercent), dcMod, pageMod, typeMod, diffMod, overcap: Math.round(overcapBonus) }
  };
}

// src/core/systems/formulas/levelFormulas.js
function expToNext(level, cfg) {
  const n = Math.max(0, level - 1);
  return Math.max(1, Math.round(cfg.expBase + cfg.expStep * n + (cfg.expCurve ?? 0) * n * n));
}
function applyExp(level, exp, gained, cfg) {
  let lv = level, xp = exp + gained, points = 0;
  while (lv < cfg.maxLevel && xp >= expToNext(lv, cfg)) {
    xp -= expToNext(lv, cfg);
    lv += 1;
    points += cfg.pointsPerLevel;
  }
  if (lv >= cfg.maxLevel) xp = 0;
  return { level: lv, exp: xp, points };
}

// src/core/systems/formulas/rewardFormulas.js
function getRewardMultiplier(state, scale, blend = 0) {
  const weights = Object.entries(phaseWeights(progressOf(state), state.active_campaign?.phases, blend));
  if (!weights.length) return 1;
  return weights.reduce((sum, [id, w]) => sum + (scale?.[id] ?? 1) * w, 0);
}
function scaleReward(value, multiplier) {
  if (typeof value !== "number" || value === 0 || !Number.isFinite(multiplier)) return value;
  return Math.sign(value) * Math.max(1, Math.round(Math.abs(value) * multiplier));
}

// src/core/systems/choiceProcessor.js
function processChoice(state, choiceIndex, checkConfig, devMode, devFixedRollD20) {
  const ev2 = state.current_event;
  if (ev2?.answered) return null;
  const choice = ev2?.choices?.[choiceIndex];
  if (!choice) return null;
  if (!canAfford(choice.cost, state.gold, state.soul_essence)) return null;
  const cost = { gold: choice.cost?.gold ?? 0, soul: choice.cost?.soul ?? 0 };
  const updates = { current_event: { ...ev2, answered: true } };
  let rollResult = null;
  let outcome;
  if (choice.stat_check?.stat) {
    rollResult = resolveCheck({
      statValue: state.stats[choice.stat_check.stat] || 2,
      dcTier: choice.stat_check.dc,
      currentPage: state.current_page,
      totalPages: state.active_campaign.total_pages,
      eventType: ev2.type,
      difficulty: state.difficulty,
      config: checkConfig,
      devMode,
      devFixedRollD20
    });
    rollResult.choice_label = choice.label;
    outcome = rollResult.outcome === "success" || rollResult.outcome === "critical_success" ? choice.on_success : choice.on_failure;
  } else {
    outcome = choice.outcome;
  }
  const multiplier = getRewardMultiplier(state, REWARD_SCALE, PACING_CONFIG.phaseBlend);
  const scaled2 = (field) => outcome?.tiered?.includes(field) ? scaleReward(outcome[field], multiplier) : outcome?.[field];
  const outcomeSoul = scaled2("soul_delta");
  const outcomeExp = scaled2("exp");
  const outcomeGold = scaled2("gold_delta");
  const goldAfterCost = state.gold - cost.gold;
  const soulAfterCost = state.soul_essence - cost.soul;
  const newGold = Math.max(0, goldAfterCost + (outcomeGold ?? 0));
  const newSoul = Math.max(0, soulAfterCost + (outcomeSoul ?? 0));
  const goldDelta = newGold - goldAfterCost;
  const soulDelta = newSoul - soulAfterCost;
  updates.gold = newGold;
  updates.soul_essence = newSoul;
  if (outcome?.unlocks?.flags?.length) updates.world_flags = [.../* @__PURE__ */ new Set([...state.world_flags, ...flattenFlagUnlocks(outcome.unlocks.flags)])];
  const requested = [...outcome?.unlocks?.cg ? [outcome.unlocks.cg] : [], ...outcome?.unlocks?.cgs ?? []];
  const newCgs = [...new Set(requested)].filter((id) => !state.cg_collection.unlocked.includes(id));
  if (newCgs.length) updates.cg_collection = { ...state.cg_collection, unlocked: [...state.cg_collection.unlocked, ...newCgs] };
  const appliedStatDelta = {};
  if (outcome?.stat_delta) {
    const stats = { ...state.stats };
    for (const [k, d] of Object.entries(outcome.stat_delta)) {
      stats[k] = Math.min(STAT_LIMITS.max, Math.max(STAT_LIMITS.min, (stats[k] ?? STAT_LIMITS.min) + d));
      appliedStatDelta[k] = d;
    }
    updates.stats = stats;
  }
  if (ev2.type === EVENT_TYPE.RANDOM && !state.seen_random_events.includes(ev2.id)) updates.seen_random_events = [...state.seen_random_events, ev2.id];
  if (ev2.type === EVENT_TYPE.TALE && !state.seen_tales.includes(ev2.id)) updates.seen_tales = [...state.seen_tales, ev2.id];
  const passed = rollResult && (rollResult.outcome === "success" || rollResult.outcome === "critical_success");
  let expGained = outcomeExp ?? 0;
  if (passed) expGained += LEVEL_CONFIG.exp.statCheckPass;
  if (outcome?.arc_complete) expGained += LEVEL_CONFIG.exp.arcComplete;
  else if (outcome?.chapter_complete) expGained += LEVEL_CONFIG.exp.chapterComplete;
  if (state.level >= LEVEL_CONFIG.maxLevel) expGained = 0;
  if (expGained > 0) {
    const lv = applyExp(state.level, state.exp, expGained, LEVEL_CONFIG);
    updates.level = lv.level;
    updates.exp = lv.exp;
    updates.pending_stat_points = state.pending_stat_points + lv.points;
  }
  const raw = computeChoicePoints(ev2.type, rollResult) + computeChoiceBonuses(!!outcome?.chapter_complete, !!outcome?.arc_complete, newCgs.length);
  const earned = Math.round(raw * getDifficultyMultiplier(state.difficulty));
  updates.run_score = state.run_score + earned;
  const historyEntry = {
    id: ev2.id,
    node_id: ev2.node_id ?? null,
    type: ev2.type,
    title: ev2.title,
    text: ev2.text,
    choice_made: choice.label,
    roll_result: rollResult,
    outcome_text: interpolateText(outcome?.text, buildVars(state)),
    goto: outcome?.goto ?? null,
    chapter_complete: !!outcome?.chapter_complete,
    arc_complete: !!outcome?.arc_complete,
    arc_end: !!outcome?.arc_end,
    is_terminal: isExitTarget(ev2.id, outcome?.goto, state.active_campaign),
    cost,
    gold_delta: goldDelta,
    soul_delta: soulDelta,
    stat_delta: outcome?.stat_delta ? appliedStatDelta : null,
    cg_unlocks: newCgs,
    points_earned: earned,
    exp_gained: expGained,
    outcome_image: outcome?.image ?? null,
    outcome_cg: outcome?.cg ?? null
  };
  return { updates, rollResult, historyEntry, newlyUnlockedCGs: newCgs };
}

// src/content/fallback_content.js
var POOL_EMPTY_EVENT = {
  id: "pool_empty",
  type: "random_event",
  title: "A Quiet Moment",
  text: "The road is quiet. Nothing much happens for a while.",
  choices: [{ label: "Keep going", outcome: { text: "You press on." } }]
};
var FALLBACK_STUB = {
  title: "To Be Continued",
  text: "This part of the story isn\u2019t written yet.",
  choices: [{ label: "Move on", outcome: { text: "You move on." } }]
};
var FALLBACK_CONTENT = {
  poolEmptyEvent: POOL_EMPTY_EVENT,
  fallbackStub: FALLBACK_STUB,
  defaultEnding: null,
  // story.endings always contains an empty-condition default
  defaultFailureEnding: null
};

// tools/rules.mjs
var introId = STORY.intros[0].id;
var base = {
  ...createRunState(),
  active_campaign: STORY,
  difficulty: 1,
  player_name: "T",
  host_name: "H",
  gems: 0,
  leaderboard: [],
  seen_endings: [],
  seen_random_events: [],
  seen_tales: [],
  cg_collection: { unlocked: [], seen_this_run: [] },
  lifetime: INITIAL_LIFETIME,
  playthroughs_completed: 0,
  gold: 50,
  soul_essence: 20,
  purchased_arcs: [],
  purchased_tales: []
};
var ev = (type, id, extra = {}) => ({ id, type, title: id, text: "", choices: [], answered: true, ...extra });
var hist = (id, extra = {}) => ({ id, goto: null, node_id: null, ...extra });
var PC = PACING_CONFIG;
var FB = FALLBACK_CONTENT;
var fails = 0;
var t = (name, cond) => {
  console.log(cond ? "PASS" : "FAIL", name);
  if (!cond) fails++;
};
var near = (a2, b, eps = 1e-6) => Math.abs(a2 - b) < eps;
var seq = (...v) => {
  let i = 0;
  return () => v[Math.min(i++, v.length - 1)];
};
var s = { ...base, soul_essence: 0, current_page: 10, current_event: ev("random_event", "re_x"), event_history: [hist("re_x")] };
var a = advancePage(s, PC, FB);
t("soul 0 first time -> continue + warning", a.outcome === "continue" && a.updates.soul_zero_warning === true);
s = { ...s, ...a.updates, current_event: ev("random_event", "re_y"), event_history: [hist("re_x"), hist("re_y")], soul_essence: 0 };
a = advancePage(s, PC, FB);
t("soul still 0 next page -> game_over", a.outcome === "game_over" && a.updates.game_over.reason === "soul_depleted" && !!a.updates.current_failure_ending);
s = { ...s, soul_essence: 5 };
a = advancePage(s, PC, FB);
t("soul recovered -> warning clears", a.outcome === "continue" && a.updates.soul_zero_warning === false);
var phases = buildRunPhases(STORY, introId, rollPhasePages(STORY));
var endpointPhase = phases[phases.length - 1];
s = {
  ...base,
  run_phases: phases,
  soul_essence: 0,
  soul_zero_warning: true,
  current_page: STORY.total_pages,
  current_event: ev(endpointPhase.type, endpointPhase.id),
  event_history: phases.map((p3) => hist(p3.id))
};
a = advancePage(s, PC, FB);
t("endpoint at soul 0 -> ending, not game over", a.outcome === "ending" && !!a.updates.current_ending);
s = { ...s, ...a.updates };
t("advance after the ending is a noop", advancePage(s, PC, FB).outcome === "noop");
var two = { ...STORY, checkpoints: [
  { id: "cpA", type: "main_checkpoint", choices: [] },
  { id: "cpB", type: "main_checkpoint", choices: [] },
  STORY.checkpoints[STORY.checkpoints.length - 1]
] };
var twoPhases = buildRunPhases(two, introId, { cpA: 5, cpB: 5, [endpointPhase.id]: 9 });
s = { ...base, active_campaign: two, run_phases: twoPhases, current_page: 5, event_history: [hist(introId)] };
t("first same-page checkpoint is due", checkCheckpoint(s, PC)?.id === "cpA");
s = { ...s, current_event: ev("main_checkpoint", "cpA"), event_history: [hist(introId), hist("cpA")] };
a = advancePage(s, PC, FB);
t("page held for second checkpoint", a.updates.current_page === 5);
s = { ...s, ...a.updates };
t("second same-page checkpoint is due", checkCheckpoint(s, PC)?.id === "cpB");
s = { ...s, current_event: ev("main_checkpoint", "cpB"), event_history: [...s.event_history, hist("cpB")] };
a = advancePage(s, PC, FB);
t("page advances after last same-page checkpoint", a.updates.current_page === 6);
var late = { ...base, run_phases: phases, active_arc: "landlord", current_page: STORY.total_pages, event_history: phases.slice(0, -1).map((p3) => hist(p3.id)) };
t("control: endpoint is due with no arc", checkCheckpoint({ ...late, active_arc: null }, PC)?.id === endpointPhase.id);
t("endpoint defers while arc active", checkCheckpoint(late, PC) === null);
t("endpoint fires past spillover cap", checkCheckpoint({ ...late, current_page: STORY.total_pages + PC.spilloverMax + 1 }, PC)?.id === endpointPhase.id);
var choiceEv = ev("random_event", "re_t", { answered: false, choices: [{ label: "Pay and gain", cost: { gold: 5 }, outcome: { gold_delta: 10, text: "ok" } }] });
var p = { ...base, current_page: 10, current_event: choiceEv };
t("unanswered page cannot advance", advancePage(p, PC, FB).outcome === "noop");
var r1 = processChoice(p, 0, STAT_CHECK_CONFIG, "off", 10) ?? { updates: {}, historyEntry: {} };
p = { ...p, ...r1.updates, event_history: [...p.event_history, r1.historyEntry], current_page_history: [r1.historyEntry] };
t("choice applied once (gold 50 - 5 + 10)", p.gold === 55 && p.current_event.answered === true);
t("second answer on the same page is rejected", processChoice(p, 0, STAT_CHECK_CONFIG, "off", 10) === null);
t("engine does nothing while a page is showing", advanceEngine(p, PC, FB) === null);
var adv = advancePage(p, PC, FB);
var p2 = { ...p, ...adv.updates };
t("advance moves exactly one page", adv.outcome === "continue" && p2.current_page === 11);
t("second advance is a noop", advancePage(p2, PC, FB).outcome === "noop");
t("engine does nothing after the run ended", advanceEngine({ ...p2, current_ending: { id: "x" } }, PC, FB) === null);
var nodeEv = { id: "nd_t", type: "random_event", title: "n", nodes: [
  { id: "a", text: "a", choices: [{ label: "go", outcome: { goto: "b" } }] },
  { id: "b", text: "b", choices: [{ label: "end", outcome: {} }] }
] };
var hs = {
  ...base,
  active_campaign: { ...STORY, random_events: [...STORY.random_events, nodeEv] },
  current_page: 10,
  current_event: ev("random_event", "nd_t", { node_id: "a", arc_id: "landlord", chapter: 0, auto_chapter_complete: false }),
  event_history: [hist("nd_t", { goto: "b", node_id: "a" })]
};
var h = advancePage(hs, PC, FB);
t("node hop keeps arc info", h.outcome === "node_hopped" && h.updates.current_event.arc_id === "landlord" && h.updates.current_event.node_id === "b");
t("failure ending without a reason matches", findBestMatch([{ id: "f", condition: {} }], base, "soul_depleted")?.id === "f");
t("failure ending with another reason does not match", findBestMatch([{ id: "g", condition: { reason: "other" } }], base, "soul_depleted") === null);
t("failure ending with the right reason matches", findBestMatch([{ id: "h", condition: { reason: "soul_depleted" } }], base, "soul_depleted")?.id === "h");
var warn = console.warn;
console.warn = () => {
};
var rs = rollStartingResources({});
console.warn = warn;
var D = START_RESOURCE_DEFAULTS;
t("missing starting ranges fall back to defaults", rs.gold >= D.gold.min && rs.gold <= D.gold.max && rs.soul >= D.soul.min && rs.soul <= D.soul.max);
var arcBase = {
  ...base,
  run_phases: phases,
  purchased_arcs: ["landlord"],
  world_flags: ["met_landlord_arc"],
  current_page: 30,
  event_history: [hist(introId)]
};
var first = getWeightedPoolEvent(arcBase, PC, FB);
t("arc gate met: first pass records gate_met_page", first.arcGateMetPatches?.[0]?.arc_id === "landlord");
var waited = { ...arcBase, current_page: 33, arc_states: { landlord: { gate_met_page: 30 } } };
var second = getWeightedPoolEvent(waited, PC, FB);
t("arc chapter 1 appears after the 3-page gap", second.event?.id === "landlord_ch1" && second.arcId === "landlord");
var early = { ...arcBase, current_page: 31, arc_states: { landlord: { gate_met_page: 30 } } };
t("arc chapter 1 does not appear before the gap", getWeightedPoolEvent(early, PC, FB).event?.id !== "landlord_ch1");
var lateStart = { ...arcBase, current_page: 96, arc_states: { landlord: { gate_met_page: 90 } } };
t("arc starts late in the run (no page cutoff)", getWeightedPoolEvent(lateStart, PC, FB).event?.id === "landlord_ch1");
var pendingBase = { ...late, active_arc: null, purchased_arcs: ["landlord"], world_flags: ["met_landlord_arc"], arc_states: {} };
t("endpoint waits for a flagged arc that has not started", checkCheckpoint(pendingBase, PC) === null);
t("endpoint is due once that arc is completed", checkCheckpoint({ ...pendingBase, arc_states: { landlord: { completed: true } } }, PC)?.id === endpointPhase.id);
t("endpoint is due if that arc is not owned", checkCheckpoint({ ...pendingBase, purchased_arcs: [] }, PC)?.id === endpointPhase.id);
t("the flagged-arc wait still has the spillover cap", checkCheckpoint({ ...pendingBase, current_page: STORY.total_pages + PC.spilloverMax + 1 }, PC)?.id === endpointPhase.id);
t("pickByShare drops empty buckets", pickByShare({ danger: [], filler: [1] }, { danger: 100, filler: 1 }, () => 0) === "filler");
t("pickByShare follows the shares (low roll)", pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.29) === "a");
t("pickByShare follows the shares (high roll)", pickByShare({ a: [1], b: [1] }, { a: 30, b: 70 }, () => 0.31) === "b");
t("pickByShare with no shares treats buckets as equal", pickByShare({ a: [1], b: [1] }, {}, () => 0.9) === "b");
t("pickByShare returns null when everything is empty", pickByShare({ a: [], b: [] }, { a: 1, b: 1 }) === null);
var scopeList = [{ id: "g1" }, { id: "l1", location: "x" }];
t("scope pick can choose a location event", pickScoped(scopeList, { locationShare: 60 }, () => 0.5).id === "l1");
t("scope pick can choose a generic event", pickScoped(scopeList, { locationShare: 60 }, () => 0.9).id === "g1");
t("a list with only location events returns one", pickScoped([{ id: "l1", location: "x" }], { locationShare: 60 }, () => 0.9).id === "l1");
var camp = (randoms, tales = []) => ({ ...STORY, random_events: randoms, tales, arcs: [] });
var rnd = (id, category, extra = {}) => ({ id, type: "random_event", title: id, category, choices: [{ label: "ok", outcome: {} }], ...extra });
var tl = (id) => ({ id, type: "tale", title: id, owned_by_default: true, choices: [{ label: "ok", outcome: {} }] });
var st = (c, extra = {}) => ({ ...base, run_phases: phases, active_campaign: c, current_page: 10, ...extra });
var mix = st(camp([rnd("d1", "danger"), rnd("f1", "filler"), rnd("r1", "rumor")]));
var seenCats = /* @__PURE__ */ new Set();
for (let i = 0; i < 300; i++) seenCats.add(getWeightedPoolEvent(mix, PC, FB).event.category);
t("every category with eligible events gets drawn", ["danger", "filler", "rumor"].every((c) => seenCats.has(c)));
var nocat = st(camp([{ id: "u1", type: "random_event", title: "u", choices: [{ label: "ok", outcome: {} }] }]));
t("an event with no category is treated as filler", getWeightedPoolEvent(nocat, PC, FB).event.id === "u1");
var afterTale = st(camp([rnd("x1", "filler")], [tl("tale_x")]), { pacing: { consecutive_random_events: 0, consecutive_tales: 1 } });
var sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(afterTale, PC, FB).event.type === "tale") sawTale = true;
t("no tale right after a tale", !sawTale);
var freeTale = st(camp([rnd("x1", "filler")], [tl("tale_x")]), { pacing: { consecutive_random_events: 0, consecutive_tales: 0 } });
sawTale = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(freeTale, PC, FB).event.type === "tale") sawTale = true;
t("a tale can appear when the last page was not a tale", sawTale);
var cool = st(camp([rnd("c1", "filler")]), { random_event_cooldowns: { c1: 9 } });
t("a cooled-down pool relaxes cooldowns before giving up", getRandomEventOnly(cool, PC, FB).id === "c1");
t("a truly empty pool uses poolEmptyEvent", getRandomEventOnly(st(camp([])), PC, FB).id === FB.poolEmptyEvent.id);
var forced = st(camp([rnd("x1", "filler")], [tl("tale_x")]), { pacing: { consecutive_random_events: PC.maxConsecutiveRandom, consecutive_tales: 0 }, event_history: [hist(introId)] });
t("the forced tale has the same result shape as other picks", (() => {
  const r = resolveNextEvent(forced, PC, FB);
  return r.arcId === null && r.isStubChapter === false;
})());
var mid = {
  ...base,
  run_phases: phases,
  purchased_arcs: ["landlord"],
  active_arc: "landlord",
  current_page: 11,
  arc_states: { landlord: { current_chapter: 1, last_chapter_end_page: 10 } },
  active_campaign: { ...STORY, tales: [tl("tale_x")] }
};
var leaked = false;
for (let i = 0; i < 100; i++) {
  const e2 = getWeightedPoolEvent(mid, PC, FB).event;
  if (e2.type === "tale" || e2.id === "landlord_ch2") leaked = true;
}
t("mid-arc gap gives filler only (no tale, no early chapter)", !leaked);
var ready = getWeightedPoolEvent({ ...mid, current_page: 16 }, PC, FB);
t("mid-arc chapter fires once its gap has passed", ready.event?.id === "landlord_ch2" && ready.arcId === "landlord");
var PH = STORY.phases;
t("phaseWeights: early page", JSON.stringify(phaseWeights(0.1, PH, 0.1)) === '{"early":1}');
t("phaseWeights: mid page", JSON.stringify(phaseWeights(0.45, PH, 0.1)) === '{"mid":1}');
t("phaseWeights: late page", JSON.stringify(phaseWeights(0.8, PH, 0.1)) === '{"late":1}');
var halfway = phaseWeights(0.3, PH, 0.1);
t("phaseWeights: the boundary blends both phases evenly", near(halfway.early, 0.5) && near(halfway.mid, 0.5));
var nearEdge = phaseWeights(0.29, PH, 0.1);
t("phaseWeights: the blend is gradual", near(nearEdge.early, 0.6) && near(nearEdge.mid, 0.4));
t("phaseWeights: blend 0 is a hard edge", JSON.stringify(phaseWeights(0.3, PH, 0)) === '{"mid":1}');
t("phaseWeights: no phases gives no weights", Object.keys(phaseWeights(0.5, null, 0.1)).length === 0);
var sharesAt = (page) => sharesFor(st(camp([]), { current_page: page }), PC);
t("shares inside a phase are that phase's shares", near(sharesAt(10).filler, PC.phaseShares.early.filler) && near(sharesAt(45).danger, PC.phaseShares.mid.danger));
t("shares on a boundary page are the average of both phases", near(sharesAt(30).filler, (PC.phaseShares.early.filler + PC.phaseShares.mid.filler) / 2));
t("danger share is higher late than early", sharesAt(90).danger > sharesAt(10).danger);
t("past total_pages stays in the last phase", near(sharesAt(STORY.total_pages + 12).danger, PC.phaseShares.late.danger));
t("discovery has no share (it has its own lane)", !("discovery" in sharesAt(10)));
var scaled = sharesFor(st({ ...camp([]), total_pages: 200 }, { current_page: 60 }), PC);
t("phases scale with total_pages (page 60 of 200 is a boundary-blend, not early)", near(scaled.filler, (PC.phaseShares.early.filler + PC.phaseShares.mid.filler) / 2));
t("rollLane: an empty list returns null", rollLane([], () => 1, () => 0) === null);
t("rollLane: p = 1 always fires", rollLane([{ id: "a" }], () => 1, () => 0.999)?.id === "a");
t("rollLane: p = 0 never fires", rollLane([{ id: "a" }], () => 0, () => 0) === null);
var two2 = [{ id: "a", p: 0.2 }, { id: "b", p: 0.3 }];
t("rollLane: fires below 1 - product(1 - p)", rollLane(two2, (e) => e.p, seq(0.43, 0.1))?.id === "a");
t("rollLane: does not fire at or above it", rollLane(two2, (e) => e.p, seq(0.45, 0.1)) === null);
t("rollLane: the pick is weighted by p", rollLane(two2, (e) => e.p, seq(0.1, 0.5))?.id === "b");
var disc = (id, extra = {}) => rnd(id, "discovery", { gate: { page: { min: 2, max: 60 } }, ...extra });
var L = PC.discoveryLane;
t("discovery chance starts at base when its window opens", near(discoveryChance(disc("d"), 2, L), L.base));
t("discovery chance grows by step each page", near(discoveryChance(disc("d"), 12, L), L.base + L.step * 10));
t("discovery chance is capped", near(discoveryChance(disc("d"), 1e3, L), L.cap));
t("discovery chance counts from the window start, not page 1", near(discoveryChance({ gate: { page: { min: 40 } } }, 40, L), L.base));
var dOne = st(camp([disc("d1")]), { current_page: 10 });
t("discovery lane fires on a low roll", pickDiscoveryLane(dOne, PC, () => 0)?.id === "d1");
t("discovery lane misses on a high roll", pickDiscoveryLane(dOne, PC, () => 0.99) === null);
t("a discovered location is excluded", pickDiscoveryLane(st(camp([disc("d1", { exclude: { flags: [{ flag: "x" }] } })]), { current_page: 10, world_flags: ["x"] }), PC, () => 0) === null);
t("outside its window it is not eligible", pickDiscoveryLane(st(camp([disc("d1", { gate: { page: { min: 40, max: 60 } } })]), { current_page: 10 }), PC, () => 0) === null);
var twoDisc = camp([disc("d1"), disc("d2")]);
t("a second discovery waits for the gap", pickDiscoveryLane(st(twoDisc, { current_page: 10, random_event_cooldowns: { d1: 8 } }), PC, () => 0) === null);
t("the next discovery comes once the gap has passed", pickDiscoveryLane(st(twoDisc, { current_page: 14, random_event_cooldowns: { d1: 8 } }), PC, () => 0)?.id === "d2");
var PC0 = { ...PC, discoveryLane: { base: 0, step: 0, cap: 0.5, gapPages: 5 } };
var onlyShare = st(camp([disc("d1"), rnd("f1", "filler")]), { current_page: 10 });
var leakedDisc = false;
for (let i = 0; i < 300; i++) if (getWeightedPoolEvent(onlyShare, PC0, FB).event.id === "d1") leakedDisc = true;
t("discovery never joins the share roll", !leakedDisc);
var gotDisc = false;
for (let i = 0; i < 400; i++) if (getWeightedPoolEvent(st(camp([disc("d1"), rnd("f1", "filler")]), { current_page: 40 }), PC, FB).event.id === "d1") gotDisc = true;
t("discovery appears through its lane", gotDisc);
var opener = {
  id: "op1",
  type: "arc",
  title: "op",
  arc_id: "arcx",
  owned_by_default: true,
  gate: { page: { min: 10, max: 20 } },
  exclude: { flags: [{ flag: "f_arcx" }] },
  choices: [{ label: "ok", outcome: {} }]
};
var arcX = { id: "arcx", owned_by_default: false, chapters: 1, gate: { flags: [{ flag: "f_arcx" }] }, chapter_content: [] };
var withOpener = (randoms = []) => ({ ...camp(randoms, [opener]), arcs: [arcX] });
var oc = (extra = {}) => st(withOpener(), { current_page: 15, purchased_arcs: ["arcx"], ...extra });
var OL = PC.openerLane;
t("opener chance starts at base when its window opens", near(openerChance(opener, 10, 100, OL), OL.base));
t("opener chance ramps linearly", near(openerChance(opener, 15, 100, OL), OL.base + (1 - OL.base) * 0.5));
t("opener chance is 1 at the end of its window", openerChance(opener, 20, 100, OL) === 1);
t("an opener with no window ramps over the whole run", near(openerChance({}, 51, 100, OL), OL.base + (1 - OL.base) * (49 / 98)) && openerChance({}, 100, 100, OL) === 1);
t("opener lane is guaranteed at the end of the window", pickOpenerLane(oc({ current_page: 20 }), PC, () => 0.999)?.id === "op1");
t("opener lane does nothing before its window opens", pickOpenerLane(oc({ current_page: 9 }), PC, () => 0) === null);
t("opener lane does nothing for an arc that is not owned", pickOpenerLane(oc({ current_page: 20, purchased_arcs: [] }), PC, () => 0) === null);
t("opener lane does nothing once the opener flag is set", pickOpenerLane(oc({ current_page: 20, world_flags: ["f_arcx"] }), PC, () => 0) === null);
t("opener lane misses on a high roll before the deadline", pickOpenerLane(oc({ current_page: 12 }), PC, () => 0.99) === null);
t("openers are not in the normal tale pool", !getEligibleTales(oc()).some((x) => x.id === "op1") && getEligibleOpeners(oc()).some((x) => x.id === "op1"));
var atDeadline = st(withOpener([rnd("f1", "filler")]), { current_page: 20, purchased_arcs: ["arcx"] });
var missedOpener = false;
for (let i = 0; i < 100; i++) if (getWeightedPoolEvent(atDeadline, PC, FB).event.id !== "op1") missedOpener = true;
t("the scheduler plays the opener at its deadline every time", !missedOpener);
console.log(fails ? `${fails} FAILED` : "all passed");
process.exit(fails ? 1 : 0);
