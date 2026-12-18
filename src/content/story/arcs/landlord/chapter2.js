// src/content/story/arcs/landlord/chapter2.js
// Landlord, Chapter 2 (chapter index 1): The Real Offer
// Last chapter: every terminal outcome sets arc_complete. Includes a CHA
// check whose success AND failure both complete the arc.

export const LANDLORD_CHAPTER_2 = {
  id: 'landlord_ch2',
  title: 'The Real Offer',
  chapter: 1,
  stub: false,
  nodes: [
    {
      id: 'start',
      text: '"Word’s gotten around about your shop," the landlord says, dropping the pretense of small talk. "I could make some things easier for you. For a cut."',
      choices: [
        {
          label: 'Take the deal',
          outcome: {
            text: 'You shake on it. Whatever "easier" turns out to mean, you’ll find out soon enough.',
            gold_delta: 20,
            arc_complete: true,
            cg: 'landlord_cg2_corrupt',
            unlocks: { cg: 'landlord_cg2_corrupt' },
            goto: 'exit',
          },
        },
        {
          label: 'Haggle the cut down',
          stat_check: { stat: 'cha', dc: 'medium' },
          on_success: {
            text: 'You find the exact number he can’t refuse. He shakes your hand, mildly annoyed and mostly impressed.',
            gold_delta: 30,
            arc_complete: true,
            cg: 'landlord_cg2_corrupt',
            unlocks: { cg: 'landlord_cg2_corrupt' },
            goto: 'exit',
          },
          on_failure: {
            text: 'He sees right through you, and the cut goes up instead of down.',
            gold_delta: -10,
            arc_complete: true,
            goto: 'exit',
          },
        },
        {
          label: 'Turn him down',
          outcome: {
            text: '"Your loss," he says, and means it. He doesn’t come around as often after that, which might be its own kind of answer.',
            arc_complete: true,
            cg: 'landlord_cg2_honest',
            unlocks: { cg: 'landlord_cg2_honest' },
            goto: 'exit',
          },
        },
      ],
    },
    { id: 'exit', exit: true },
  ],
};