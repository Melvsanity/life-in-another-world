// src/content/story/sub_epilogue.js
// SUB_EPILOGUES are shown after the Epilogue: every one whose condition matches. Same point of view as main_epilogue.js.

export const SUB_EPILOGUES = [
  {
    id: 'epilogue_clean_books',
    title: 'Clean Books',
    condition: { flags_required: ['guild_audit_clean'] },
    text: 'The Guild framed the host’s audit stamp. You are long gone, but apprentices still stop to look at it.',
  },
];