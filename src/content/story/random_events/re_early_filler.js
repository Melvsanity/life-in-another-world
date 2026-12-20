// ── Early filler events ──
import { defineEvents } from '../define';

export const EARLY_FILLER_EVENTS = defineEvents({ phase: 'early', category: 'filler' }, [
  {
    id: 're_thirsty_traveler', title: 'A Thirsty Traveler',
    text: 'A sweating traveler asks if you have a Basic Stamina potion. “Name your price.”',
    choices: [
      { label: 'Sell at 10 gold', outcome: { text: 'A clean, simple sale.', gold_delta: 10, soul_delta: 5, exp: 'small' } },
      {
        label: 'Ask for 14 gold', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'He grumbles, then pays the extra.', gold_delta: 14, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'He shakes his head and walks off.' },
      },
      { label: 'Decline', outcome: { text: 'He tips his hat and moves on.' } },
    ],
  },
  {
    id: 're_cheap_tonic', title: 'A Suspiciously Cheap Tonic',
    text: 'A peddler offers a Recovery tonic for 15 gold. “Genuine. Ask anyone.”',
    choices: [
      {
        label: 'Buy it (15 gold)', cost: { gold: 15 }, stat_check: { stat: 'int', dc: 'medium' },
        on_success: { text: 'The tonic is genuine. You resell it at a nice profit.', gold_delta: 28, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'It’s mostly water. The peddler is already gone.' },
      },
      {
        label: 'Inspect it first', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'The smell gives it away. You learn what a diluted tonic looks like, and the peddler slips you a coin to keep quiet.', gold_delta: 8, soul_delta: 5, exp: 'small' },
        on_failure: { text: 'You can’t tell either way, and hand it back.' },
      },
      { label: 'Walk away', outcome: { text: 'You keep your coin.' } },
    ],
  },
  {
    id: 're_apprentice_mage', title: 'A Broke Apprentice',
    text: 'A young mage counts out coins for a Basic Light scroll. “I’m a little short.”',
    choices: [
      { label: 'Sell at 6 gold', outcome: { text: 'She pays and hurries off.', gold_delta: 6, soul_delta: 5, exp: 'small' } },
      {
        label: 'Press for 9 gold', stat_check: { stat: 'cha', dc: 'medium' },
        on_success: { text: 'She sighs, rummages in her sleeves, and finds the rest.', gold_delta: 9, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'She can’t afford it and leaves empty-handed.' },
      },
      { label: 'Give her a discount (3 gold)', outcome: { text: 'She beams. You file the goodwill away.', gold_delta: 3, soul_delta: 5, exp: 'small' } },
      { label: 'Send her on her way', outcome: { text: 'She nods and wanders off.' } },
    ],
  },
  {
    id: 're_heavy_crate', title: 'A Heavy Crate',
    text: 'A porter is struggling to lift a crate onto his wagon. “Give me a hand and I’ll make it worth your while.”',
    choices: [
      {
        label: 'Lift it with him', stat_check: { stat: 'str', dc: 'easy' },
        on_success: { text: 'Together you swing it up. He pays you a few coins.', gold_delta: 10, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'You strain a muscle and the crate slips back down.' },
      },
      { label: 'Hold the wagon steady', outcome: { text: 'Barely work, but he tosses you a coin.', gold_delta: 5, soul_delta: 5, exp: 'small' } },
      { label: 'Wish him luck', outcome: { text: 'He grunts and keeps trying.' } },
    ],
  },
  {
    id: 're_lonely_pilgrim', title: 'A Lonely Pilgrim',
    text: 'A pilgrim at the roadside offers to share his meal. “The road is long without company.”',
    choices: [
      {
        label: 'Share the meal', stat_check: { stat: 'cha', dc: 'easy' },
        on_success: { text: 'You talk through the afternoon. He parts with a blessing and a few coins, and something warm lingers in you.', gold_delta: 5, soul_delta: 10, exp: 'small' },
        on_failure: { text: 'The conversation sputters out, and you part politely.' },
      },
      { label: 'Sell him a trinket (6 gold)', outcome: { text: 'He buys a charm “for luck”.', gold_delta: 6, soul_delta: 5, exp: 'small' } },
      { label: 'Thank him and go', outcome: { text: 'He nods and returns to his bread.' } },
    ],
  },
]);