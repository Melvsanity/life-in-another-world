// ── Global rumor events ──
import { defineEvents } from '../define';

// Only the ask choice sets the lore flag, and the rumor excludes itself on that flag.
export const GLOBAL_RUMOR_EVENTS = defineEvents({ category: 'rumor' }, [
  {
    id: 're_global_rumor_honey_trap', title: 'The Peddlers’ Warning',
    exclude: { flags: [{ flag: 'lore_honey_trap_heard' }] },
    text: `As you walk along the road, you pass a group of peddlers chatting beside their carts. A bit of their conversation catches your attention.
“Did you hear? Another traveler got robbed by that woman near the woods.”
“Again? Hah! Let me guess, she offered him some company before taking his gold?”
“That’s the one! She keeps targeting lone travelers. Honestly, you’d better keep your purse close if you ever run into her.”`,
    choices: [
      { label: 'Keep Walking', outcome: { text: 'You decide it’s none of your business and continue along the road.' } },
      { label: 'Ask for More Details', outcome: { text: `You approach the peddlers and ask about the woman. They explain how she uses flirtation to distract travelers before secretly picking their pockets.
“Just don’t let her sweet talk you into lowering your guard,” one of them warns.`, unlocks: { flags: [{ flag: 'lore_honey_trap_heard' }] } } },
    ],
  },
  {
    id: 're_global_rumor_diluted_potion', title: 'A Rookie’s Bad Purchase',
    exclude: { flags: [{ flag: 'lore_diluted_potion_heard' }] },
    text: `A group of young adventurers has stopped to rest beside the road. One of them seems rather frustrated while talking to the others.
“That peddler sold me a lousy potion! Said it was a new formulation, but it barely did anything!”
“Hah! And you actually believed him?”
“Well, the bottle looked fine! I only realized something was wrong after drinking it. It was practically watered-down junk!”
“Serves you right for trusting every peddler you meet. You should’ve checked before buying.”
The rookie sighs, clearly regretting the purchase.`,
    choices: [
      { label: 'Mind Your Own Business', outcome: { text: 'You decide not to get involved and continue along your way.' } },
      { label: 'Ask About the Peddler', outcome: { text: `You approach the adventurers and ask about the peddler. They describe a traveling salesman who approaches people along the road, offering supposedly improved potions at unusually cheap prices.
“Just watch out if you run into him. His potions are mostly watered down, and his sales pitch is all he has going for him.”`, unlocks: { flags: [{ flag: 'lore_diluted_potion_heard' }] } } },
    ],
  },
  {
    id: 're_global_rumor_counterfeit_potions', title: 'The Counterfeit Potions',
    exclude: { flags: [{ flag: 'lore_counterfeit_potions_heard' }] },
    text: `A small group of merchants is gathered around a cart beside the road. One of them is angrily complaining about something.
“That scoundrel sold me an entire batch of spoiled potions! Claimed they were freshly made, too!”
“Did you even check what you were buying?”
“Of course I did! Everything looked fine when I bought them. But by the time I tried selling them, the whole batch had gone bad!”
“Sounds like someone was cutting corners. You should’ve known better than to trust such a deal.”
The merchant angrily packs his belongings, muttering about reporting the scammer to the guards.`,
    choices: [
      { label: 'Keep Walking', outcome: { text: 'You decide it’s none of your business and continue along the road.' } },
      { label: 'Ask for More Details', outcome: { text: `You approach the merchants and ask about the scammer. They explain that the man sets up a small roadside stall, laying out a carpet and displaying rows of potions for sale. He claims to offer a new and improved formulation, encouraging travelers to buy in bulk.
“Just be careful if you run into him. His sales pitch is convincing, but his products are nothing but watered-down garbage.”`, unlocks: { flags: [{ flag: 'lore_counterfeit_potions_heard' }] } } },
    ],
  },
  {
    id: 're_global_rumor_bandit_ambush', title: 'The Bandits’ Trap',
    exclude: { flags: [{ flag: 'lore_bandit_ambush_heard' }] },
    text: `Two travelers are resting beside a tree. One of them seems rather shaken as he recounts something to his companion.
“I swear, that woman looked like she was badly injured! She was lying beside a tree, crying and begging for help!”
“And you stopped to help her?”
“Of course I did! But the moment I got close, she grabbed me. Then a whole group of bandits came rushing out of the bushes!”
“Hah! Sounds like you walked straight into their trap.”
“Those bastards took everything I had! Apparently, the woman was working with them the entire time.”
His companion shakes his head.
“Better keep your guard up. Some bandits will use any trick to rob an unsuspecting traveler.”`,
    choices: [
      { label: 'Mind Your Own Business', outcome: { text: 'You decide not to get involved and continue along the road.' } },
      { label: 'Ask About the Ambush', outcome: { text: `You approach the travelers and ask them for more details. The shaken traveler explains that the bandits use one of their own as bait, having a woman pretend to be injured beside the road. While someone stops to help, the others wait nearby, hidden among the bushes, ready to surround their target.
“Just remember, if you ever see an injured woman asking for help near the road, take a good look around before approaching. There might be more of them hiding nearby.”`, unlocks: { flags: [{ flag: 'lore_bandit_ambush_heard' }] } } },
    ],
  },
]);