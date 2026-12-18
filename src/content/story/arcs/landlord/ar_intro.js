// src/content/story/arcs/landlord/ar_intro.js
// Arc opener: a free Tale (arc_id) whose only job is to set this arc's gate flag.
// It only fires once the arc is owned (the price lives on the arc, see index.js)
// and is hidden from the Anthology Tales tab (getTaleCards filters out arc_id).
// The opener lane plays it: its chance ramps up over `phase` and reaches 100% at the end of the window,
// so an owned arc always starts by then. Gate openers on a phase (pages), not on a location.

export const LANDLORD_OPENER_FLAG = 'met_landlord_arc';

export const LANDLORD_OPENER = {
  id: 'arc_landlord_intro',
  arc_id: 'landlord',
  phase: ['early', 'mid'], // pages 2-60 on a 100-page run
  title: 'The Landlord',
  icon: '🗝️',
  owned_by_default: true,
  exclude: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
  nodes: [
    {
      id: 'start',
      text: 'A man in a coat two sizes too warm for the season leans on your counter like he owns the place. Technically, he might. "New owner," he says. "We should talk about the lease."',
      choices: [
        {
          label: 'Hear him out',
          outcome: {
            text: 'He names a number that’s more than fair, then adds, almost as an afterthought, that he’ll stop by to check on things. You get the sense that isn’t optional.',
            unlocks: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
            goto: 'exit',
          },
        },
        {
          label: 'Ask who put him in charge of the block',
          outcome: {
            text: '"Nobody," he says, entirely unbothered. "Ask around." You get the feeling people have, and the answers weren’t reassuring.',
            unlocks: { flags: [{ flag: LANDLORD_OPENER_FLAG }] },
            goto: 'exit',
          },
        },
      ],
    },
    { id: 'exit', exit: true },
  ],
};