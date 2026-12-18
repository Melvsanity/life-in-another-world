// src/content/story/random_events/re_2_mid_one_time.js
// MID one-time events: Soul fillers and stat events. Each excludes itself on its own flag. Phase ['mid', 'late'].
// Pricing rules are in re_2_mid_filler.js.
// TODO (stat events): failure should also apply a temporary -1 (about 5 pages, curable with Soul Essence). That needs the
// timed-debuff feature, so failure only sets the done flag (and keeps any gold loss) for now.
import { defineEvents } from '../define';

export const MID_ONE_TIME_EVENTS = defineEvents({ phase: ['mid', 'late'], category: 'one_time' }, [
  {
    // The Greater Healing Potion (90 g) and Standard (30 g) are taken as gold costs. A failed attempt gives only a Basic
    // potion (10 g), so the 30 g cost is refunded down to 10 g.
    id: 're_travel1_party_healer', title: 'The Party’s Healer',
    exclude: { flags: [{ flag: 'filler_partyhealer_met' }] },
    text: 'Another adventuring party rests beside the road, their fire burning low. Their healer waits until the others drift off to their bedrolls, then walks over with her empty vials clinking at her belt. Her purse hangs flat at her side. She asks about the Greater Healing Potion in your pack, her voice low. Her friend needs it, and she has no coin to pay.',
    choices: [
      { label: 'Accept what she offers', cost: { gold: 90 }, outcome: { text: 'You hand her the potion, and she takes your hand with trembling relief. She leads you past the firelight, into the quiet between the trees. By the time the camp stirs, she is back at her friend’s side, and the hunger inside you has settled.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_partyhealer_met' }] } } },
      {
        label: 'Name a fairer price', cost: { gold: 30 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You offer a Standard potion instead. She hesitates, then lets out a surprised laugh and takes your hand. You leave before dawn with the hunger eased.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_partyhealer_met' }] } },
        on_failure: { text: 'She suddenly looks unsure and says she shouldn’t have asked. She takes a Basic potion for her friend and returns to camp.', gold_delta: 20, unlocks: { flags: [{ flag: 'filler_partyhealer_met' }] } },
      },
      { label: 'Decline kindly', outcome: { text: 'You tell her it isn’t necessary and hand her a Basic potion on credit. She thanks you quietly and returns to her friend.' } },
    ],
  },
  {
    id: 're_travel1_roadside_hot_spring', title: 'The Roadside Hot Spring',
    exclude: { flags: [{ flag: 'filler_hotspring_met' }] },
    text: 'Steam drifts between the pines, and the smell of warm minerals leads you off the road to a small pool tucked into the rocks. A lantern hangs above the water, where a woman soaks up to her shoulders. She notices you and smiles. "It’s free, peddler. The company’s extra."',
    choices: [
      {
        label: 'Join her in the water', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'The warmth loosens your tongue, and hers. The lantern burns low before either of you notices. You leave at first light, relaxed, with the hunger quiet inside you.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_hotspring_met' }] } },
        on_failure: { text: 'You stumble over your words, and she laughs gently. You soak in comfortable silence until the water cools.', unlocks: { flags: [{ flag: 'filler_hotspring_met' }] } },
      },
      { label: 'Sell her a Recovery Potion', outcome: { text: 'She sighs happily at the bottle and pays you from a pouch resting on the rocks.', gold_delta: 8 } },
      { label: 'Leave her to her soak', outcome: { text: 'You back away quietly, the steam closing behind you.' } },
    ],
  },
  {
    id: 're_travel1_caravan_cook', title: 'The Caravan Cook',
    exclude: { flags: [{ flag: 'filler_caravancook_met' }] },
    text: 'At the tail end of a halted caravan, a broad-shouldered cook scrapes the last of the stew into a pot while the drivers snore beneath their wagons. The others say she buried her husband two winters ago and hasn’t stopped working since. She glances at your pack, then at the empty space on her bench, and keeps stirring.',
    choices: [
      {
        label: 'Help her clean up', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You dry bowls while she talks, and the talk drifts from the road to the quiet years behind her. When the last lantern gutters, she takes your hand and leads you behind the wagon, where the night passes warm and unhurried. You leave before the caravan wakes, the hunger dulled to a murmur.', soul_delta: 'small', unlocks: { flags: [{ flag: 'filler_caravancook_met' }] } },
        on_failure: { text: 'You say the wrong thing about her late husband, and her face closes. She hands you a bowl of stew and turns back to her pot.', unlocks: { flags: [{ flag: 'filler_caravancook_met' }] } },
      },
      { label: 'Sell her a Preservation Scroll', outcome: { text: 'She turns the scroll over, clearly impressed, and buys two for the long road ahead.', gold_delta: 16 } },
      { label: 'Take a bowl and move on', outcome: { text: 'The stew is better than a caravan has any right to serve. You finish it on the road.' } },
    ],
  },
  // ── Stat events ──
  {
    id: 're_travel1_stat_stuck_wagon', title: 'The Stuck Wagon',
    exclude: { flags: [{ flag: 'stat_stuckwagon_done' }] },
    text: 'A merchant’s wagon sits axle-deep in a muddy rut, and the driver is arguing with a mule that refuses to pull. He spots you and waves you over, asking if you can lend a shoulder.',
    choices: [
      {
        label: 'Push the wagon free', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You brace against the wood and heave until the wheels groan and pop loose. The driver whoops, and your arms ache with a satisfying strength.', stat_delta: { str: 1 }, exp: 'small', unlocks: { flags: [{ flag: 'stat_stuckwagon_done' }] } },
        on_failure: { text: 'The wagon refuses to budge, and something twinges in your back. You limp away as he finds another way.', unlocks: { flags: [{ flag: 'stat_stuckwagon_done' }] } },
      },
      { label: 'Wish him luck', outcome: { text: 'You shrug and keep walking, his grumbling carrying down the road behind you.' } },
    ],
  },
  {
    id: 're_travel1_stat_roadside_riddler', title: 'The Roadside Riddler',
    exclude: { flags: [{ flag: 'stat_riddler_done' }] },
    text: 'An old woman sits behind a crooked table of dried herbs, a wooden board of carved pegs resting between you. "Beat my game and I’ll pay you for the trouble," she says. "Lose, and you buy a bundle of weeds."',
    choices: [
      {
        label: 'Play her game', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'After three tries, the pegs click into place. She cackles and hands over your winnings, and the pattern stays sharp in your mind.', stat_delta: { int: 1 }, gold_delta: 10, exp: 'small', unlocks: { flags: [{ flag: 'stat_riddler_done' }] } },
        on_failure: { text: 'You stare at the board until your head throbs. She sells you a bundle of weeds with a smirk.', gold_delta: -8, unlocks: { flags: [{ flag: 'stat_riddler_done' }] } },
      },
      { label: 'Decline politely', outcome: { text: 'You wave her off, and she shrugs and returns to her pegs.' } },
    ],
  },
  {
    id: 're_travel1_stat_pilgrims_bundle', title: 'The Pilgrim’s Bundle',
    exclude: { flags: [{ flag: 'stat_pilgrim_done' }] },
    text: 'At the foot of a long hill, an old pilgrim stands bent beneath a bundle of offerings meant for the shrine at the top. His knees tremble, but he seems too proud to ask for help.',
    choices: [
      {
        label: 'Carry it up for him', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'The slope is steep, but you keep a steady pace and set the bundle down at the shrine. He blesses you with trembling hands, and your lungs feel wider on the way down.', stat_delta: { vit: 1 }, gold_delta: 10, exp: 'small', unlocks: { flags: [{ flag: 'stat_pilgrim_done' }] } },
        on_failure: { text: 'Halfway up, your legs give out. You rest on the slope, wheezing, until he takes the bundle back himself.', unlocks: { flags: [{ flag: 'stat_pilgrim_done' }] } },
      },
      { label: 'Sell him a Stamina Potion', outcome: { text: 'He drinks it, straightens, and takes the hill with firm steps. He pays with a grateful smile.', gold_delta: 10, unlocks: { flags: [{ flag: 'stat_pilgrim_done' }] } } },
    ],
  },
]);