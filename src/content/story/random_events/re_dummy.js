// DUMMY TEST CONTENT. Remove before shipping (and from random_events/index.js).
const STATS = ['str', 'int', 'cha', 'vit'];

const base = (scope, category, i) => ({
  id: `re_dummy_${scope}_${category}_${i + 1}`,
  title: `[TEST] ${scope} ${category} ${i + 1}`,
  text: `Test event: ${scope} ${category} number ${i + 1}.`,
  category,
  ...(scope === 'global' ? {} : { phase: scope }),
});

// Global events use gold tiers so they scale; phase events use raw gold.
const gain = (scope) => (scope === 'global' ? 'small' : 5);

const filler = (scope, i) => ({
  ...base(scope, 'filler', i),
  choices: [
    { label: 'Help out', outcome: { text: 'You earn a few coins.', gold_delta: gain(scope) } },
    { label: 'Walk on', outcome: { text: 'You keep walking.' } },
  ],
});

const danger = (scope, i) => ({
  ...base(scope, 'danger', i),
  choices: [
    {
      label: 'Face it', stat_check: { stat: STATS[i % STATS.length], dc: 'medium' },
      on_success: { text: 'You come through.', gold_delta: 8, soul_delta: 1 },
      on_failure: { text: 'It goes badly.', gold_delta: -5, soul_delta: -3 },
    },
    { label: 'Back away', outcome: { text: 'You lose a few coins in the rush.', gold_delta: -3 } },
  ],
});

const oneTime = (scope, i) => {
  const event = base(scope, 'one_time', i);
  const flags = [{ flag: `${event.id}_done` }];
  return {
    ...event,
    exclude: { flags },
    choices: [
      { label: 'Take the chance', outcome: { text: 'It pays off.', gold_delta: gain(scope), exp: 'small', unlocks: { flags } } },
      { label: 'Leave it', outcome: { text: 'You let it pass.', unlocks: { flags } } },
    ],
  };
};

const rumor = (scope, i) => {
  const event = base(scope, 'rumor', i);
  const flags = [{ flag: `${event.id}_heard` }];
  return {
    ...event,
    exclude: { flags },
    choices: [
      { label: 'Listen closely', outcome: { text: 'You remember the story.', unlocks: { flags } } },
      { label: 'Half listen', outcome: { text: 'Some of it sticks.', unlocks: { flags } } },
    ],
  };
};

const make = (scope, builder, count) => Array.from({ length: count }, (_, i) => builder(scope, i));

export const DUMMY_EVENTS = [
  ...make('global', filler, 10),
  ...make('global', oneTime, 10),
  ...make('global', rumor, 5),
  ...['early', 'late'].flatMap((scope) => [
    ...make(scope, filler, 10),
    ...make(scope, danger, 10),
    ...make(scope, oneTime, 10),
  ]),
];