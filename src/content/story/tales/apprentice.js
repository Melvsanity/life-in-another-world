// Tale: node graph, free by default. A failed check hops to another node.
export const TALE_APPRENTICE = {
  id: 'tale_apprentice', title: 'The Eager Apprentice', icon: '🎓',
  owned_by_default: true,
  exclude: { flags: [{ flag: 'apprentice_resolved' }] },
  nodes: [
    {
      id: 'start',
      text: 'A teenager hovers in your doorway, apron two sizes too big. “I’d work for free. I just want to learn.”',
      choices: [
        { label: 'Give them a quick lesson', outcome: { text: 'You hand over a mortar and a bag of herbs. “Watch closely.”', goto: 'lesson' } },
        { label: 'Turn them away', outcome: { text: 'They leave without arguing, which somehow makes it worse.', unlocks: { flags: [{ flag: 'apprentice_resolved' }] } } },
      ],
    },
    {
      id: 'lesson', screen_break: true,
      text: 'The kid watches your hands like they might disappear. You explain the base, the grind, the exact count of the stir.',
      choices: [{
        label: 'Walk them through it', stat_check: { stat: 'int', dc: 'easy' },
        on_success: { text: 'They repeat it back perfectly and grin.', soul_delta: 5, unlocks: { flags: [{ flag: 'apprentice_hired' }, { flag: 'apprentice_resolved' }] } },
        on_failure: { text: 'Your explanation wanders off a cliff. They leave confused.', goto: 'kind' },
      }],
    },
    {
      id: 'kind',
      text: 'They’re halfway out the door, shoulders slumped. It wasn’t their fault.',
      choices: [
        { label: 'Hire them anyway', cost: { gold: 10 }, outcome: { text: 'You press a few coins into their hand. They look like you gave them the moon.', soul_delta: 3, unlocks: { flags: [{ flag: 'apprentice_hired' }, { flag: 'apprentice_resolved' }] } } },
        { label: 'Let them go', outcome: { text: 'The door closes softly.', unlocks: { flags: [{ flag: 'apprentice_resolved' }] } } },
      ],
    },
  ],
};
