// src/content/fallback_content.js
export const POOL_EMPTY_EVENT = {
  id: 'pool_empty', type: 'random_event', title: 'A Quiet Moment',
  text: 'The road is quiet. Nothing much happens for a while.',
  choices: [{ label: 'Keep going', outcome: { text: 'You press on.' } }],
};
export const FALLBACK_STUB = {
  title: 'To Be Continued', text: 'This part of the story isn’t written yet.',
  choices: [{ label: 'Move on', outcome: { text: 'You move on.' } }],
};
export const FALLBACK_CONTENT = {
  poolEmptyEvent: POOL_EMPTY_EVENT,
  fallbackStub: FALLBACK_STUB,
  defaultEpilogue: null,        // story.epilogues always contains an empty-condition default
  defaultFailureEpilogue: null,
};
