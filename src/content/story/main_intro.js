// src/content/story/main_intro.js
// INTROS: one is picked at random at the start of every run and always plays on page 1.
// IDs: intro_N. The scene name lives in `title`.
// Costs live on choices as `cost: { gold?, soul? }`. Every choice set MUST contain at least one free choice.
// Event shape: flat ({ text, choices }) or node graph ({ nodes: [...] }).
// Text in backticks keeps its line breaks, so don't indent the lines inside it.

export const INTROS = [
  {
    id: 'intro_1', title: 'The Wounded Peddler', beat_type: 'main_intro',
    image: '/assets/BannerFallback.png',
    text: `You wander through the forest undergrowth, squeezing between roots and fallen branches.
    As you approach a nearby road, something catches your attention.
    Scattered supplies litter the dirt. Broken bottles, torn pouches, and various goods lie abandoned along the path. A large backpack rests nearby, its contents spilling out.
    Nearby, a figure is slumped against a tree. Their clothes are torn, and deep claw marks cover their body.
    A wounded human, barely clinging to life.`,
    choices: [
      {
        label: 'Take over the body',
        outcome: {
          text: `You crawl toward the dying human and envelop their body.
          As assimilation takes hold, unfamiliar memories flood your mind. Faces, places, and conversations flash through your consciousness.
          Gradually, the memories settle. Your host was a traveling peddler, familiar with gold, potions, scrolls, and nearby settlements.
          With a new body and the peddler's memories, your new life begins.`,
        },
      },
    ],
  },
  {
    id: 'intro_2', title: 'The Sleeping Merchant', beat_type: 'main_intro',
    image: '/assets/BannerFallback.png',
    text: `You wander through the dense forest, your gelatinous body squeezing between tangled roots and fallen branches.
    As you make your way deeper into the woods, a faint glow catches your attention.
    A small campsite sits in a nearby clearing. A campfire burns quietly, casting flickering shadows across the surrounding trees.
    Beside the fire, a lone human sleeps peacefully on a bedroll. Nearby, several supply crates and a large backpack rest against a tree. Scattered goods, a merchant's ledger, and empty potion bottles lie around the campsite.`,
    choices: [
      {
        label: 'Take over the body',
        outcome: {
          text: `You crawl toward the sleeping human and slowly envelop their body.
          As assimilation takes hold, unfamiliar memories flood your mind. Faces, distant settlements, bustling marketplaces, and conversations flash through your consciousness, leaving you disoriented.
          Gradually, the memories settle. Your host was a traveling merchant, familiar with trade routes, the value of gold, and the various goods exchanged between settlements.
          With a new body and the merchant's memories, your new life begins.`,
        },
      },
    ],
  },
  {
    id: 'intro_3', title: 'The Fallen Porter', beat_type: 'main_intro',
    image: '/assets/BannerFallback.png',
    text: `You wander through the dungeon, your gelatinous body slowly sliding across the cold stone floor.
    As you make your way through a nearby passage, something catches your attention.
    Scattered supplies litter the ground. Broken potion bottles, torn pouches, and several scrolls lie abandoned among the debris. A large backpack rests nearby, its contents spilling across the floor.
    Further ahead, a human is slumped against the dungeon wall. Their armor is battered, and deep wounds cover their body. They are barely breathing.`,
    choices: [
      {
        label: 'Take over the body',
        outcome: {
          text: `You crawl toward the dying human and envelop their body.
          As assimilation takes hold, unfamiliar memories flood your mind. Faces, conversations, and fleeting moments from another life flash through your consciousness, leaving you disoriented.
          Gradually, the memories settle. Your host was a dungeon porter who traveled alongside adventurers, carrying their supplies and equipment. You learn about dungeon expeditions, the value of gold, and the various potions and scrolls used by adventurers.
          With a new body and the porter's memories, your new life begins.`,
        },
      },
    ],
  },
];