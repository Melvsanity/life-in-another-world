// src/content/story/random_events/re_1_early_danger.js
// EARLY danger: mostly mild penalties, plus one high-risk event (the Honeytrap, -50 g). Phase ['early', 'mid'].
// A choice with `requires` only shows if that rumor flag is set (rumors live in re_0_global_rumor.js and vil_cloverleaf/).
import { defineEvents } from '../define';

export const EARLY_DANGER_EVENTS = defineEvents({ phase: ['early', 'mid'], category: 'danger' }, [
  {
    id: 're_global_bather_waterfall', title: 'The Bather at the Waterfall',
    text: 'A side path off the road leads you toward the sound of crashing water. Through a screen of ferns, you spot a small pool beneath a waterfall, with a woman’s clothes folded on a flat rock. Someone is singing softly behind the falling water.',
    choices: [
      {
        label: 'Take a peek', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You part the ferns without a sound. Sunlight turns the spray gold, and she stands waist-deep in the pool, water running down her shoulders as she hums, unaware of you. You watch a moment longer than you should, then slip away unseen.', exp: 'small' },
        on_failure: { text: 'A twig snaps under your boot. She spins around, and her song turns into a furious shout. She snatches a dagger from her pile of clothes and says she will drag you to the village guard unless you pay for her silence. You hand over your coins and retreat with your ears burning.', gold_delta: -25 },
      },
      { label: 'Walk away', outcome: { text: 'You decide it isn’t worth the risk and head back to the road. The singing carries on behind you, unbroken.' } },
    ],
  },
  {
    id: 're_global_honeytrap', title: 'The Honeytrap',
    text: 'A woman in a low-cut dress waves you down from the roadside, saying her cart is stuck deep in the forest and she needs a strong back. She brushes a strand of hair from her neck and gestures for you to follow. The woods beyond her are far too quiet.',
    choices: [
      {
        label: 'Follow her deep into the forest', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'Far from the road, she pushes you against a tree, her dress slipping off one shoulder as her lips find your neck. A twig snaps behind you. You shove her aside and bolt through the brush, the goons shouting and crashing after you, and lose them in the trees, panting but unharmed.', exp: 'small' },
        on_failure: { text: 'She is still pressed against you when three men step out of the brush. Before you can pull free, they pin your arms, strip your purse, and shove you into the dirt. The woman blows you a kiss as they walk away.', gold_delta: -50 },
      },
      {
        label: 'Walk away', stat_check: { stat: 'int', dc: 'hard' },
        on_success: { text: 'Her smile is too practiced, and the brush is too quiet. You decline and keep to the road, and behind you the goons slink back into hiding.', exp: 'small' },
        on_failure: { text: 'You turn to leave, but three men step onto the road and block your path. The woman strolls out behind them, smiling coldly. They take your purse and let you go with a warning.', gold_delta: -50 },
      },
      { label: 'Spot the ambush', requires: { flags: ['lore_tollgang_heard'] }, outcome: { text: 'The carter’s warning comes back to you. You notice a second set of boot prints beside hers and a glint of steel in the brush. You decline loudly, and the men slink back without a word.', exp: 'medium' } },
    ],
  },
  {
    id: 're_global_bandit_toll', title: 'The Bandit Toll',
    text: 'A fallen tree blocks the road ahead, and a burly bandit stands in front of it with a rusty axe planted across the path. Two others lounge on the bank, grinning. "Pay the toll, merchant, or turn around and find another way."',
    choices: [
      { label: 'Pay the toll', cost: { gold: 20 }, outcome: { text: 'You count out the coins. The bandit weighs them in his palm and waves you through with a mock bow.' } },
      {
        label: 'Haggle the toll down', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'You argue that a poor merchant makes a poor victim, and that a friendly road brings more travelers to rob later. The bandit laughs, takes a few coins, and lets you pass.', gold_delta: -8 },
        on_failure: { text: 'He scowls, unimpressed, and doubles the price for your trouble.', gold_delta: -40 },
      },
      { label: 'Call out their trick', requires: { flags: ['lore_tollgang_heard'] }, outcome: { text: 'You mention their gang and the woman who lures travelers off the road. The bandit’s grin falters, and he grunts and waves you through without a word.', exp: 'small' } },
    ],
  },
  {
    id: 're_global_howling_campfire', title: 'Howling at the Campfire',
    text: 'Night falls as you set up camp beside the road. The fire has barely caught when a long howl rolls across the hills, answered by another, closer. Something out there is circling.',
    choices: [
      { label: 'Use a Basic Scent-Masking Potion or Beast-Ward Scroll', cost: { gold: 10 }, outcome: { text: 'You splash the potion around the camp, or pin the scroll to a post. The howls drift off, and you sleep peacefully until dawn.' } },
      {
        label: 'Ignore the howling and sleep', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You pull your cloak tight and doze off. The wolves circle once, find nothing worth the trouble, and leave. You wake rested and untouched.', exp: 'small' },
        on_failure: { text: 'Snarling jolts you awake. Wolves tear at your pack, and claws rake your leg. You burn a Beast-Ward Scroll in a panic to drive them off, then spend a little essence to close the wounds.', gold_delta: -12, soul_delta: '-small' },
      },
      // Only shows after the Cloverleaf rumor "Howling at Dusk" (lore_howlingatdusk_heard).
      { label: 'Pile on the firewood', requires: { flags: ['lore_howlingatdusk_heard'] }, outcome: { text: 'The hunters said the howls keep their distance from a big fire. You stack the wood high and keep it roaring, and the wolves circle once before fading into the dark.', exp: 'medium' } },
    ],
  },
  {
    id: 're_global_lone_wolf', title: 'The Lone Wolf',
    text: 'For the last mile, you have felt eyes on your back. When you glance behind, a lean grey wolf pads along the treeline, matching your pace and stopping when you stop. It does not growl or rush. It simply waits for you to make a mistake.',
    choices: [
      {
        label: 'Face it down', stat_check: { stat: 'str', dc: 'medium' },
        on_success: { text: 'You turn, plant your feet, and hold its gaze. The wolf’s ears flatten, and after a long moment it slinks back into the trees.', exp: 'medium' },
        on_failure: { text: 'It sees your hesitation and lunges. Teeth catch your forearm before you drive it off, and you spend a little essence to close the wound.', soul_delta: '-small' },
      },
      {
        label: 'Throw it a Basic Scent-Masking Potion', stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'You smash the potion on the road and step into the brush. The wolf sniffs the spill, loses your trail, and wanders off.', exp: 'small' },
        on_failure: { text: 'The smell only confuses it for a moment. It bites at your pack, shredding the straps and spilling coins as you run.', gold_delta: -8 },
      },
      {
        label: 'Keep walking calmly', stat_check: { stat: 'vit', dc: 'medium' },
        on_success: { text: 'You keep a steady pace and never look back. Near the next bend, the wolf stops and turns away.', exp: 'small' },
        on_failure: { text: 'Your nerve cracks, and you break into a run. The wolf closes in, and you fight it off with a torn sleeve and a bleeding shoulder, then spend a little essence to heal.', soul_delta: '-small' },
      },
    ],
  },
]);