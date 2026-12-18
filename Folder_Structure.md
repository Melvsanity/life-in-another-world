# Folder Structure

life-in-another-world/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   └── assets/                        ← copy: BannerFallback.png, female.png
├── tools/
│   ├── smoke.mjs                      CHANGED: category mix, pool-empty %, arc completion, rookie chain reach
│   ├── rules.mjs                      CHANGED: exit moved to the end; scheduler tests added
│   ├── expand.mjs                     NEW: tests for zone / location / discovers / reward tiers
│   └── content_report.mjs             PLANNED: counts by zone x category x location
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css                        ←
    │
    ├── core/
    │   ├── config/
    │   │   ├── engine_defaults.js     CHANGED: categoryShares, locationShare, REWARD_TIERS, maxConsecutiveTales 1
    │   │   ├── game_config.js
    │   │   └── legal_content.js       placeholder
    │   ├── data/
    │   │   ├── constants.js           CHANGED: + EVENT_CATEGORY / EVENT_CATEGORIES
    │   │   └── content_registry.js
    │   ├── store/
    │   │   ├── gameStore.js
    │   │   ├── runState.js
    │   │   ├── saveData.js
    │   │   ├── devOverrides.js
    │   │   └── storageAdapter.js
    │   └── systems/
    │       ├── gameEngine.js
    │       ├── eventScheduler.js      CHANGED (rewritten): arc start, share roll, scope pick, fallbacks
    │       ├── eventPresenter.js
    │       ├── choiceProcessor.js
    │       ├── checkResolver.js
    │       ├── pageAdvancer.js
    │       ├── endingMatcher.js
    │       ├── formulas/
    │       │   ├── levelFormulas.js
    │       │   ├── pointFormulas.js
    │       │   └── statFormulas.js
    │       ├── gates/
    │       │   ├── conditionGates.js
    │       │   └── settingsGates.js
    │       ├── helpers/
    │       │   ├── eventHelpers.js
    │       │   ├── flagHelpers.js
    │       │   ├── imageRefHelpers.js
    │       │   ├── lifetimeHelpers.js
    │       │   ├── pageSegments.js
    │       │   ├── phaseHelpers.js    pickIntro, rollPhasePages, buildRunPhases
    │       │   ├── playerGen.js       random host name + stats + starting gold/soul (rollRange,
    │       │   │                      rollStartingResources)
    │       │   ├── storyExpand.js     NEW: zoneRange, expandEvent, resolveTiers (build-time helpers)
    │       │   ├── storyValidation.js CHANGED: categories, zones, locations, tiers, duplicate ids, unset flags
    │       │   └── textHelpers.js
    │       └── queries/
    │           ├── anthologyQueries.js CHANGED: chained tales (chain_head, acts)
    │           ├── cgQueries.js
    │           ├── endingQueries.js
    │           └── leaderboardQueries.js
    │
    ├── content/
    │   ├── index.js
    │   ├── story_builder.js
    │   ├── endings.js                ENDINGS, EPILOGUES, FAILURE_ENDINGS
    │   ├── fallback_content.js
    │   ├── cg_manifest.js
    │   └── story/
    │       ├── main_story.js
    │       ├── world.js
    │       ├── define.js
    │       ├── random_events/
    │       │   ├── index.js
    │       │   ├── re_0_global_filler.js
    │       │   ├── re_0_global_onetime.js
    │       │   ├── re_0_global_rumor.js
    │       │   ├── re_1_early_filler.js
    │       │   ├── re_1_early_onetime.js
    │       │   ├── re_1_early_danger.js
    │       │   ├── re_2_mid_filler.js
    │       │   ├── re_2_mid_onetime.js
    │       │   ├── re_2_mid_danger.js
    │       │   ├── re_3_late_filler.js
    │       │   ├── re_3_late_onetime.js
    │       │   ├── re_3_late_danger.js
    │       │   └── vil_cloverleaf/
    │       │       ├── index.js
    │       │       ├── re_discovery.js
    │       │       ├── re_filler.js
    │       │       ├── re_one_time.js
    │       │       ├── re_danger.js
    │       │       └── re_rumor.js
    │       ├── tales/
    │       │   ├── index.js
    │       │   └── tl_rookie_adventurer.js   NEW: 3-act chained sample (head + 2 members) PLACEHOLDER TEST CONTENT DATA
    │       └── arcs/
    │           ├── index.js
    │           └── landlord/          PLACEHOLDER TEST CONTENT DATA
    │               ├── index.js
    │               ├── intro.js       the opener tale (sets the arc's flag)
    │               ├── chapter1.js
    │               └── chapter2.js
    │
    ├── hooks/
    │   ├── useTypewriter.js
    │   └── useVariants.js
    │
    ├── dev/
    │   ├── index.js
    │   ├── DevPanel.jsx
    │   ├── DevPanel.css               ←
    │   ├── adapter.js
    │   ├── devStore.js
    │   ├── ui.jsx
    │   └── tabs/
    │       ├── StubTab.jsx
    │       ├── CheatsTab.jsx
    │       ├── ProgressTab.jsx
    │       ├── flags/FlagsTab.jsx
    │       ├── timelines/TimelineTab.jsx
    │       └── simulator/SimTab.jsx
    │
    └── ui/
        ├── style/
        │   ├── tokens.css             ←
        │   ├── theme.css              ←
        │   └── additions.css
        ├── layouts/
        │   ├── BaseScreen.jsx / .css  menu: header + content + navbar
        │   └── GameBase.jsx / .css    run: HUD + event card + game nav
        ├── boot/
        │   ├── BootGate.jsx
        │   ├── DisclaimerScreen.jsx
        │   ├── NameInputModal.jsx
        │   ├── Boot.css               ←
        │   └── NameInputModal.css     ←
        ├── screens/
        │   ├── TitleScreen.jsx        + TitleScreen.css ←
        │   ├── MenuScreen.jsx / .css
        │   ├── MenuHomeContent.jsx
        │   ├── AnthologyScreen.jsx    CHANGED: chained tales show as one bundle card  + .css ←
        │   ├── CodexScreen.jsx        + .css ←
        │   ├── GalleryScreen.jsx      + .css ←
        │   ├── LeaderboardScreen.jsx  + .css ←
        │   └── AboutScreen.jsx        + .css ←
        └── components/
            ├── menu/
            │   ├── MenuHeader.jsx
            │   └── MenuNavBar.jsx
            ├── modal/
            │   ├── modal.css          all modal styles, one file
            │   ├── ModalShell.jsx
            │   ├── ConfirmModal.jsx   + ConfirmModal.css ←
            │   ├── LevelUpModal.jsx
            │   ├── EndingModal.jsx
            │   ├── GameOverModal.jsx
            │   └── RunEndStats.jsx
            ├── TopHUD.jsx             + TopHUD.css ←
            ├── EventCard.jsx          + EventCard.css ←
            ├── ProgressMeter.jsx      + ProgressMeter.css ←
            ├── GameNav.jsx / .css     in-run dock: Settings + Status
            ├── LoadingScreen.jsx      imported by GameBase (it wasn't in the old tree)
            ├── SettingsPanelBody.jsx  + .css ←
            ├── StartRunModal.jsx
            ├── StatAllocationCard.jsx
            ├── LegalReader.jsx        placeholder
            └── motionVariants.js