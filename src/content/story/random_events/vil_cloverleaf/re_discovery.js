// src/content/story/random_events/vil_cloverleaf/re_discovery.js
// Discovery opener for Cloverleaf. `discovers` makes story_builder exclude it once either flag is set
// (vil_cloverleaf_enter OR vil_cloverleaf_deny), and gives it the page window of the Cloverleaf location
// (story/world.js LOCATIONS). It plays through the Discovery lane (not the share roll).
// Every Cloverleaf event is gated on the enter flag.
import { defineEvents } from '../../define';

export const CLOVERLEAF_DISCOVERY = defineEvents({ category: 'discovery', discovers: 'cloverleaf' }, [
  {
    id: 're_cloverleaf_discovery', title: 'The Cloverleaf Village',
    text: 'The dirt road narrows as you approach a small rural village, nestled between open farmland and dense woodland.\n\nA weathered wooden sign beside the road reads: Cloverleaf Village.\n\nPast the busy lumberyard and wooden storefronts, novice adventurers gather outside the local tavern, pooling coins and inspecting gear before venturing into the nearby forest.',
    choices: [
      { label: 'Enter the village', outcome: { text: 'You enter Cloverleaf Village, opening the opportunity to trade with its residents and passing adventurers.', exp: 'small', unlocks: { flags: [{ flag: 'vil_cloverleaf_enter' }] } } },
      { label: 'Avoid the village', outcome: { text: 'The sight of so many armed adventurers makes you uneasy. Your instincts urge you to avoid drawing attention, so you leave the village behind and continue along the road.', unlocks: { flags: [{ flag: 'vil_cloverleaf_deny' }] } } },
      { label: 'Keep traveling', outcome: { text: 'You decide not to stop and continue along the road.', unlocks: { flags: [{ flag: 'vil_cloverleaf_deny' }] } } },
    ],
  },
]);