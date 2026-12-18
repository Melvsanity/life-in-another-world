// src/content/story/random_events/re_2_mid_danger.js
// MID danger: the Soul-draining encounters (mimics, the Red Lantern inn, wisps, the wayshrine). Phase ['mid', 'late'].
// Danger penalties are tiers ('-small', '-medium') and do scale. Wayshrine and Wisp Lights are hard-gated on their rumors
// (re_0_global_rumor.js). Their ids keep the 're_global_' prefix.
import { defineEvents } from '../define';

export const MID_DANGER_EVENTS = defineEvents({ phase: ['mid', 'late'], category: 'danger' }, [
  {
    id: 're_global_woman_by_tree', title: 'The Woman by the Tree',
    text: 'At a bend in the road, a woman in a pale cloak leans against an old oak, smiling as though she has been expecting you. She says the road is lonely at night, and for a few coins she could make it less so.',
    choices: [
      {
        label: 'Offer gold for a night', cost: { gold: 15 }, stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'Something about her feels right, and you accept. Her cloak slips from her shoulders as she draws you into the shade, her hands warm against your skin and her breath soft at your ear. The night stretches long and unhurried beneath the oak, and by dawn you leave with the hunger settled.', soul_delta: 5 },
        on_failure: { text: 'Her smile stretches too wide, and her skin splits into pale tendrils. You tear free, bleeding, and use a Standard Healing Potion to close the wounds.', gold_delta: -15 },
      },
      { label: 'Walk away', outcome: { text: 'You keep walking without looking back. Behind you, something wet slides into the roots.' } },
      { label: 'Check her shadow', requires: { flags: ['lore_palewoman_heard'] }, outcome: { text: 'The drovers’ story comes back to you, and you glance down at her feet. Her shadow stretches the wrong way. You step back before she can move, and the mimic sinks into the roots with a hiss.', exp: 'medium' } },
    ],
  },
  {
    id: 're_global_bather_stream', title: 'The Bather at the Stream',
    text: 'A shortcut through the forest leads you past a stand of willows, where the soft splash of water carries on the breeze. A woman bathes in a clear stream beyond them, her clothes folded neatly on a rock. She notices you and smiles, unbothered, as though she has been waiting for company.',
    choices: [
      {
        label: 'Get closer', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'She laughs and draws you into the water. The current is cold, but she is not. Her wet skin presses against yours, her fingers trail down your chest, and the world narrows to heat, breath, and the sound of the stream. By dusk you climb out, limbs heavy and grinning, with the hunger quiet inside you.', soul_delta: 5 },
        on_failure: { text: 'Her smile stretches, and her body melts into pale gel. The mimic wraps around your legs and drags you toward the water. You tear free with bruised ribs and a scraped arm, then drink a Basic Healing Potion to recover.', gold_delta: -10 },
      },
      { label: 'Walk away', outcome: { text: 'You back away quietly and rejoin the road. The splashing follows you for a while, then stops.' } },
      { label: 'Look for her footprints', requires: { flags: ['lore_palewoman_heard'] }, outcome: { text: 'The drovers’ tale comes back to you. No tracks lead to the water, and the folded clothes are only a lump of gel. You toss a stone, and the "woman" melts into the stream.', exp: 'medium' } },
    ],
  },
  {
    id: 're_global_wayshrine_of_astrae', title: 'The Wayshrine of Astrae',
    gate: { flags: [{ flag: 'lore_wayshrine_heard' }] },
    text: 'A small stone shrine stands at the crossroads, its offering bowl ringed with faintly glowing runes. As you draw near, the runes pulse, and your borrowed skin prickles as if something is noticing what lies beneath it.',
    choices: [
      { label: 'Leave an offering', cost: { gold: 10 }, outcome: { text: 'You drop a few coins into the bowl, and the runes dim. A strange, quiet calm settles over you as you walk on.' } },
      {
        label: 'Walk through the ward', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You grit your teeth and push through the pulsing light. It scrapes at you, but your hold on the host body holds, and the glow fades behind you.', exp: 'small' },
        on_failure: { text: 'The runes flare white-hot and burn at your core. You stagger out, drained, as a thin thread of essence is pulled from you into the stone.', soul_delta: '-small' },
      },
      { label: 'Take the long way around', outcome: { text: 'You circle the shrine through the brush, losing a little time but nothing else.' } },
    ],
  },
  {
    id: 're_global_wisp_lights', title: 'The Wisp Lights',
    gate: { flags: [{ flag: 'lore_wisps_heard' }] },
    text: 'At dusk, soft blue lights drift between the trees, bobbing like lanterns. They hum in a low, sweet tone that seems to call you off the road, and something in you leans toward them, hungry.',
    choices: [
      {
        label: 'Follow the lights', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You notice the lights flinch whenever you look away. You hold back and feed on the stray glow instead, and the wisps scatter, dimmer than before.', soul_delta: 5, exp: 'small' },
        on_failure: { text: 'You wander until the humming fills your head. The wisps cling to you and pull at your essence before you tear loose, hollow and shaking.', soul_delta: '-medium' },
      },
      { label: 'Block them with a Basic Light Scroll', outcome: { text: 'You read the scroll, and the bright flash sends the wisps scattering into the dark. You walk on with your essence intact.', exp: 'small' } },
      { label: 'Walk away', outcome: { text: 'You turn your back on the humming and keep to the road. It follows you for a while, then fades.' } },
    ],
  },
  {
    id: 're_global_abandoned_inn_woman', title: 'The Woman at the Abandoned Inn',
    text: 'A roofless inn stands off the road, one window glowing with candlelight. A woman in a thin red robe leans in the doorway, her eyes dark and her smile slow. She says the night is cold and the bed is warm, and she asks for nothing but company.',
    choices: [
      {
        label: 'Accept her invitation', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'She pulls you inside, her lips at your throat and her hands sliding under your shirt. Halfway through, you feel her start to feed, and you turn it around and drink from her instead. She gasps, startled, then flees into the night, leaving you full.', soul_delta: 10, exp: 'small' },
        on_failure: { text: 'Her kiss is sweet and her touch is heavy, and your thoughts dissolve into warmth. You wake at dawn on cold floorboards, hollow and shaking, with the inn gone.', soul_delta: '-medium' },
      },
      { label: 'Walk away', outcome: { text: 'You turn from the candlelight and keep to the road. Her laughter drifts after you for a while, then stops.' } },
      { label: 'Look for the red robe’s hem', requires: { flags: ['lore_redlantern_heard'] }, outcome: { text: 'The guard’s story comes back to you. You spot the candle burning without a wick and name her for what she is. She hisses, her glamour slips, and she vanishes into the dark.', exp: 'medium' } },
    ],
  },
]);