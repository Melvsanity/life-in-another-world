// src/content/story/sub_epilogue.js
// SUB_EPILOGUES are shown after the Epilogue: every one whose condition matches. Same point of view as main_epilogue.js.
//
// A sub-epilogue closes the story of one character or event, so describe THEIR fate and leave the protagonist's
// future to the main epilogue. A Tale or checkpoint outcome sets the flag (`subepilogue_*`), including on failure
// results worth remembering. No `priority` here: all matches are shown.

export const SUB_EPILOGUES = [
  // SAMPLE (uncomment once an outcome sets the flag)
  // {
  //   id: 'sub_noblewoman_safe',
  //   title: 'TITLE',
  //   condition: { flags_required: ['subepilogue_noblewoman_safe'] },
  //   text: 'TEXT',
  // },

  // Your earlier entry, kept for reference. Its flag is still set by checkpoint_2.
  // {
  //   id: 'epilogue_clean_books',
  //   title: 'Clean Books',
  //   condition: { flags_required: ['guild_audit_clean'] },
  //   text: 'The Guild framed the host’s audit stamp. You are long gone, but apprentices still stop to look at it.',
  // },
];