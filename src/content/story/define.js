// src/content/story/define.js
// Applies shared defaults (phase, location, category, ...) to every event in a file, so each event only states what
// differs. An event's own fields win over the defaults.
//
//   export const CLOVERLEAF_DANGER = defineEvents(
//     { location: 'cloverleaf', category: 'danger' },
//     [ { id: 're_cloverleaf_mill_fire', title: '…', choices: [ … ] } ],
//   );
//
// A location event needs no phase: its location's window is its page range.
// A generic event gets its phase from the file it lives in: defineEvents({ phase: ['early', 'mid'], category: 'filler' }, [ … ]).
export const defineEvents = (defaults, events) => events.map((e) => ({ ...defaults, ...e }));