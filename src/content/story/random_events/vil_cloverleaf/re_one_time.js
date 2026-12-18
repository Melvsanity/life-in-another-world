// src/content/story/random_events/vil_cloverleaf/re_one_time.js
// Page range: the Cloverleaf window in story/world.js LOCATIONS (no `zone` or `phase` needed here).
// Cloverleaf one-time events: Soul Essence fillers and their follow-ups. Each excludes itself on its own flag.
// Gated on vil_cloverleaf_enter by `location`. Flags are per run.
import { defineEvents } from '../../define';

export const CLOVERLEAF_ONE_TIME = defineEvents({ location: 'cloverleaf', category: 'one_time' }, [
  // ── Tavern & Inn ──
  {
    id: 're_cloverleaf_farmers_wife', title: 'The Farmer’s Wife',
    exclude: { flags: [{ flag: 'vil_farmerwife_met' }] },
    text: 'A farmer’s wife sits alone at the back of the tavern, turning a mug she has barely touched. Her husband is away hauling grain, and the harvest was poor. When she notices your pack, she lowers her voice and asks if you are staying in the village tonight. She says she could use some coin, and a little company would not hurt either.',
    choices: [
      { label: 'Pay her price', cost: { gold: 25 }, outcome: { text: 'You count out the coins. She slips out the back door, and you follow a few minutes later so no one sees. By dawn she is gone, and your essence feels fuller.', soul_delta: 'small', unlocks: { flags: [{ flag: 'vil_farmerwife_met' }] } } },
      {
        label: 'Haggle gently', cost: { gold: 15 }, stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You keep your voice kind, and she softens and names a smaller price. The night passes quietly, and you leave before the village wakes, fuller in essence.', soul_delta: 'small', unlocks: { flags: [{ flag: 'vil_farmerwife_met' }] } },
        on_failure: { text: 'She flushes, suddenly embarrassed, and says she should not have asked. She leaves her mug and hurries out.', gold_delta: 15 },
      },
      { label: 'Decline and leave her be', outcome: { text: 'You decline kindly. She nods, a little relieved, and returns to her mug.' } },
    ],
  },

  // ── Adventurer Guild ──
  {
    id: 're_cloverleaf_struggling_adventurer', title: 'The Struggling Adventurer',
    exclude: { flags: [{ flag: 'vil_guild_struggler_met' }] },
    text: 'A young female adventurer sits alone on a bench near the guild board, her armor patched and one boot split at the seam. Her last hunt went badly, and the guild clerk has just refused her another advance. When she notices your pack, she lowers her voice. She can’t pay in coin, she says, but she can offer something else for a few supplies.',
    choices: [
      { label: 'Trade a Basic Healing Potion for a night', cost: { gold: 10 }, outcome: { text: 'You hand her the potion. She smiles, a little shy, and leads you to her rented room above the tavern. By dawn she is gone, and your essence feels fuller.', soul_delta: 'small', unlocks: { flags: [{ flag: 'vil_guild_struggler_met' }] } } },
      {
        label: 'Help her without asking for anything', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You sell her a Basic Healing Potion at a fair price and talk her through a safer hunting route. She laughs, relieved, and insists on buying you a drink. Later, the evening turns warm, and you leave fuller in essence.', soul_delta: 'small', gold_delta: 10, exp: 'small', unlocks: { flags: [{ flag: 'vil_guild_struggler_met' }, { flag: 'vil_guild_struggler_friend' }] } },
        on_failure: { text: 'Your advice sounds clumsy and she bristles. She buys a Basic Healing Potion and goes back to her bench.', gold_delta: 10, unlocks: { flags: [{ flag: 'vil_guild_struggler_met' }] } },
      },
      { label: 'Decline and leave her be', outcome: { text: 'You shake your head kindly. She nods, embarrassed, and returns to counting her few coins.' } },
    ],
  },
  {
    // Only after "Help her without asking for anything" succeeded (vil_guild_struggler_friend).
    id: 're_cloverleaf_struggling_adventurer_followup', title: 'The Struggling Adventurer: Back on Her Feet',
    gate: { flags: [{ flag: 'vil_guild_struggler_friend' }] },
    exclude: { flags: [{ flag: 'vil_guild_struggler_followup' }] },
    text: 'The young adventurer from the guild bench waves you over, her armor freshly patched and a new boot on her foot. She finished her first hunt using your route, and her purse is heavier than it has been in weeks. She says she owes you.',
    choices: [
      { label: 'Accept her thanks', outcome: { text: 'She pays you for the advice and slips you a monster part she salvaged. Later, she lingers by your side at the tavern, and the night turns warm. You leave fuller in essence.', soul_delta: 'small', gold_delta: 15, exp: 'small', unlocks: { flags: [{ flag: 'vil_guild_struggler_followup' }] } } },
      {
        label: 'Sell her supplies for her next hunt', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She buys a Standard Healing Potion and a Basic Antidote, and promises to send her party your way.', gold_delta: 40, exp: 'small', unlocks: { flags: [{ flag: 'vil_guild_struggler_followup' }] } },
        on_failure: { text: 'She buys a Basic Healing Potion and says she’ll save the rest of her coins.', gold_delta: 10, unlocks: { flags: [{ flag: 'vil_guild_struggler_followup' }] } },
      },
    ],
  },

  // ── Lumberyard ──
  {
    id: 're_cloverleaf_woodcutters_daughter', title: 'The Woodcutter’s Daughter',
    exclude: { flags: [{ flag: 'vil_lumberyard_cutter_met' }] },
    text: 'A broad-shouldered young woman hauls a log across the lumberyard, sweat darkening her shirt. Her father’s crew is short-handed, and she has been working the saw alone since dawn. She spots you watching and smirks. "Strong arms or just a strong pack?"',
    choices: [
      {
        label: 'Help her stack the logs', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You match her pace until the sun sinks. Laughing and out of breath, she pulls you into the drying shed, and the evening turns warm. You leave fuller in essence.', soul_delta: 'small', exp: 'small', unlocks: { flags: [{ flag: 'vil_lumberyard_cutter_met' }] } },
        on_failure: { text: 'You drop a log on your foot, and she bursts out laughing. She sends you off with a pat on the back.' },
      },
      { label: 'Sell her a Basic Stamina Potion', outcome: { text: 'You hand her a Basic Stamina Potion. She downs it, pays, and gets back to work.', gold_delta: 10, exp: 'small', unlocks: { flags: [{ flag: 'vil_lumberyard_cutter_met' }] } } },
      { label: 'Wave and move on', outcome: { text: 'You wave and walk on. She shrugs and returns to the saw.' } },
    ],
  },
]);