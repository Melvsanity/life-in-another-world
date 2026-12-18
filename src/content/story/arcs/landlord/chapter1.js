// src/content/story/arcs/landlord/chapter1.js
// Landlord, Chapter 1 (chapter index 0): Checking In
// Node-type with an explicit exit node. chapter_complete advances the arc to chapter 2.

export const LANDLORD_CHAPTER_1 = {
  id: 'landlord_ch1',
  title: 'Checking In',
  chapter: 0,
  stub: false,
  nodes: [
    {
      id: 'start',
      cg: 'landlord_cg1',
      text: 'The landlord is back, right on schedule, eyeing your shelves with open curiosity. "Business good?" he asks, in a tone that suggests he already knows the answer.',
      choices: [
        {
          label: 'Keep it vague',
          outcome: {
            text: '"Can’t complain," you say. He nods slowly, like that’s the answer he expected, and the one he’ll remember.',
            chapter_complete: true,
            unlocks: { cg: 'landlord_cg1' },
            cg: 'landlord_cg1',
            goto: 'exit',
          },
        },
        {
          label: 'Show him the ledger',
          outcome: {
            text: 'He whistles at the numbers, impressed despite himself. "Didn’t expect that," he admits, then charges a small "records fee" anyway.',
            gold_delta: -5,
            chapter_complete: true,
            unlocks: { cg: 'landlord_cg1' },
            cg: 'landlord_cg1',
            goto: 'exit',
          },
        },
      ],
    },
    { id: 'exit', exit: true },
  ],
};