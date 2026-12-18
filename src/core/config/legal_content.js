// src/core/config/legal_content.js
// ── Legal documents: Terms & Conditions and Privacy Policy ───────────────
// One source for the wording, so the About page and the first-launch disclaimer
// show the same words and never drift apart. Plain data: pass GAME_CONFIG.app.
//
// This is a DRAFT written to match what the game does today. Review it, and
// re-check the privacy statements below whenever the game changes.
//
// VERIFY BEFORE RELEASE (the privacy text claims these are all true):
//   - no analytics, advertising, or tracking library is installed (check package.json)
//   - nothing is sent to a server (no fetch/XHR to your own or third-party APIs)
//   - fonts/icons (Tabler) are bundled or self-hosted, not loaded from a CDN. A CDN
//     request exposes the player's IP address to that host.
//   - saves stay in local storage only (see core/store/storageAdapter.js)
//   - Settings has a Clear Save Data button (Privacy section 3 promises it)
//   - the game has audio, or remove "audio assets" from Terms section 4
//
// A governing-law section was left out on purpose (free game, no jurisdiction named).
// If you ever charge money, add one back as a final Terms section.

export function getLegalDocs(app = {}) {
  const { title = 'Merchant Life in Another World', contentWarning = '', minAge = 18 } = app;
  const warning = contentWarning ? ` This title contains ${contentWarning}.` : '';

  return {
    terms: {
      title: 'TERMS & CONDITIONS',
      sections: [
        {
          id: 'content',
          heading: '1. CONTENT & AGE NOTICE',
          text:
            `${title} is interactive fiction intended for appropriate audiences.${warning} ` +
            `Where mature or explicit themes are present, all depicted characters are fictional adults (18+). ` +
            `By accessing this game, you confirm you meet the age requirement of ${minAge}+ in your jurisdiction and are legally permitted to view such content.`,
        },
        {
          id: 'acceptance',
          heading: '2. ACCEPTANCE OF TERMS & ASSUMPTION OF RISK',
          text:
            'By launching and playing this title, you agree to these terms. You acknowledge and agree that your access and use of this software is strictly at your own risk.',
        },
        {
          id: 'warranty',
          heading: '3. DISCLAIMER OF WARRANTIES & LIMITATION OF LIABILITY',
          text:
            'This game is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, the developers and creators shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use of this software.',
        },
        {
          id: 'ip',
          heading: '4. INTELLECTUAL PROPERTY',
          text:
            'All narrative scripts, artwork, characters, audio assets, code, and design elements remain the exclusive intellectual property of the developers and creators.',
        },
        {
          id: 'compliance',
          heading: '5. USER COMPLIANCE',
          text:
            'You are solely responsible for adhering to local laws in your country or state regarding the downloading and viewing of this game.',
        },
      ],
    },

    privacy: {
      title: 'PRIVACY POLICY',
      sections: [
        {
          id: 'stored',
          heading: '1. WHAT STAYS ON YOUR DEVICE',
          text:
            'Your progress, save data, leaderboard, unlocked content, settings, and the player name you choose are saved on your device only. They are never uploaded or shared.',
        },
        {
          id: 'collected',
          heading: "2. WHAT WE DON'T COLLECT",
          text:
            'The game has no accounts, no advertising, and no analytics or tracking tools. It does not collect personal information, and it does not send your data to any server.',
        },
        {
          id: 'delete',
          heading: '3. DELETING YOUR DATA',
          text:
            'You can erase everything the game has saved at any time from Settings, using Clear Save Data. Clearing your browser or app data also removes it. Because nothing is stored anywhere else, deleting it on your device deletes it completely.',
        },
        {
          id: 'age',
          heading: '4. AGE',
          text: `This game is intended for adults aged ${minAge}+ and is not directed at children.`,
        },
        {
          id: 'changes',
          heading: '5. CHANGES',
          text: 'If a future version changes how data is handled, this policy will be updated to say so.',
        },
      ],
    },
  };
}