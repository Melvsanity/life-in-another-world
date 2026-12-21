// DUMMY TEST CONTENT: 10 chains x 3 acts. Remove before shipping (and from tales/index.js).
const NAMES = ['Baker', 'Smith', 'Herbalist', 'Bard', 'Fisher', 'Scribe', 'Tanner', 'Miller', 'Porter', 'Glazier'];
const STATS = ['str', 'int', 'cha', 'vit'];
const ACTS = [1, 2, 3];

const doneFlag = (n, act) => `dummy_${n}_${act}_done`;

const makeAct = (name, n, act) => {
  const flags = [{ flag: doneFlag(n, act) }];
  return {
    id: `tale_dummy_${n}_${act}`,
    title: `[TEST] ${name}, Act ${act}`,
    act,
    // Head: free, with an entry window. Members: gated on the previous act.
    ...(act === 1
      ? { chain_title: `[TEST] The ${name}`, owned_by_default: true, gate: { page: { min: 2, max: 90 } } }
      : { chain_head: `tale_dummy_${n}_1`, gate: { flags: [{ flag: doneFlag(n, act - 1) }] } }),
    ...(act === ACTS.length ? { chain_end: true } : {}),
    exclude: { flags },
    nodes: [
      {
        id: 'start',
        text: `Test chain ${n}, act ${act}. The ${name.toLowerCase()} needs help.`,
        choices: [{ label: 'Listen', outcome: { text: 'You hear them out.', goto: 'task' } }],
      },
      {
        id: 'task', screen_break: true,
        text: `The ${name.toLowerCase()} shows you the problem.`,
        choices: [
          {
            label: 'Try to solve it', stat_check: { stat: STATS[(n + act) % STATS.length], dc: 'easy' },
            on_success: { text: 'It works.', gold_delta: 5, soul_delta: 2, goto: 'end' },
            on_failure: { text: 'It does not work.', gold_delta: -3, goto: 'end' },
          },
          { label: 'Give simple advice', outcome: { text: 'They nod.', goto: 'end' } },
        ],
      },
      {
        id: 'end',
        text: act === ACTS.length ? 'Their story comes to a close.' : 'They promise to return.',
        choices: [{ label: 'Say goodbye', outcome: { text: 'You part ways.', unlocks: { flags } } }],
      },
    ],
  };
};

export const DUMMY_TALES = NAMES.flatMap((name, i) => ACTS.map((act) => makeAct(name, i + 1, act)));