# Folder Structure

Legend: NEW = added in the rebuild · CHANGED = edited in the rebuild · OFF = exists but switched off · (removed files are listed at the bottom)

life-in-another-world/
├── index.html
├── package.json
├── vite.config.js
├── README.md                          CHANGED: rewritten for the rebuild (chains, dynamic run length)
├── public/
│   └── assets/                        BannerFallback.png, female.png (female.png was only used by the removed CG manifest; keep it only if events use it as an `image`)
├── tools/                             run all four after engine or content changes (commands in README.md)
│   ├── rules.mjs                      CHANGED: arc sections removed; Tale cooldown, chains, batch, run extension, chain safeguard tests
│   ├── scale.mjs                      CHANGED: arcs/CG removed from the state and content lists
│   ├── expand.mjs                     phase / location / discovers / reward-tier expansion tests (unchanged)
│   ├── smoke.mjs                      CHANGED: 300 headless runs + synthetic stress chains ($env:SYNTH_CHAINS, default 8),
│   │                                  chain invariants, run-length report; the Endpoint may be LATER than its rolled page
│   ├── .out/                          build output (add "tools/.out/" to .gitignore)
│   └── content_report.mjs             PLANNED: counts by phase x category x location
└── src/
    ├── main.jsx                       CHANGED: the dev tool glob line is commented out
    ├── App.jsx
    ├── App.css
    │
    ├── core/
    │   ├── config/
    │   │   ├── engine_defaults.js     CHANGED: PACING_CONFIG has taleCooldown, maxChainBatch, chainEntryLimit, chainStallPages;
    │   │   │                          arc / opener / spillover / maxConsecutive* settings removed
    │   │   ├── game_config.js         CHANGED: saveKey 'merchant-life-v2-save'
    │   │   └── legal_content.js       Terms & Privacy text (draft: verify before release)
    │   ├── data/
    │   │   ├── constants.js           CHANGED: EVENT_TYPE.ARC removed
    │   │   └── content_registry.js    CHANGED: exports STORY only
    │   ├── store/
    │   │   ├── gameStore.js           CHANGED: cg_collection, purchased_arcs, buyArc removed
    │   │   ├── runState.js            CHANGED: arc fields and pacing{} removed; + tale_cooldown_until, chains, chain_batch
    │   │   ├── saveData.js            CHANGED: PROFILE_KEYS without cg_collection / purchased_arcs
    │   │   ├── devOverrides.js        roll / intro overrides for the dev tool
    │   │   └── storageAdapter.js
    │   └── systems/
    │       ├── gameEngine.js          CHANGED: audits chains, then schedules; returns only the patch + current_event
    │       ├── eventScheduler.js      CHANGED (rewritten): checkpoint (Endpoint waits for chains) > discovery lane > share roll >
    │       │                          scope pick > fallbacks. Returns { event }. Tale cooldown, chain entry / continuation rules
    │       ├── taleTracker.js         NEW: hasActiveChains, rollTaleCooldown, onTalePageEnd (chain start / progress / done + batch),
    │       │                          auditChains (runtime safeguard)
    │       ├── eventPresenter.js      CHANGED: arc fields removed
    │       ├── choiceProcessor.js     CHANGED: CG, chapter and arc handling removed
    │       ├── checkResolver.js
    │       ├── pageAdvancer.js        CHANGED: arc tracking removed; leaving a Tale page starts the cooldown and updates chain state
    │       ├── endingMatcher.js
    │       ├── formulas/
    │       │   ├── levelFormulas.js
    │       │   ├── pointFormulas.js   CHANGED: arc points, chapter / arc / CG bonuses removed
    │       │   ├── rewardFormulas.js  progression scaling of tiered rewards
    │       │   └── statFormulas.js
    │       ├── gates/
    │       │   ├── conditionGates.js  CHANGED: + evaluateGate (a whole gate against the run state)
    │       │   └── settingsGates.js
    │       ├── helpers/
    │       │   ├── eventHelpers.js    CHANGED: findOwningArcId removed; flattenNode has no node_cg
    │       │   ├── flagHelpers.js
    │       │   ├── lifetimeHelpers.js
    │       │   ├── pageSegments.js    CHANGED: no cg fields
    │       │   ├── phaseHelpers.js    pickIntro, rollPhasePages, buildRunPhases
    │       │   ├── playerGen.js       random host name + stats + starting gold/soul (rollStartingResources)
    │       │   ├── progressHelpers.js progressOf, phaseWeights (shared by the scheduler and reward scaling)
    │       │   ├── storyExpand.js     CHANGED: windowRange, phaseRange, expandEvent, resolveTiers, + stampChains (build-time helpers)
    │       │   ├── storyValidation.js CHANGED: validateStory(story, world); CG / arc checks removed; + chain checks
    │       │   │                      (entry by 90%, chain_end reachable, continuations reachable)
    │       │   └── textHelpers.js
    │       └── queries/
    │           ├── anthologyQueries.js CHANGED: tales only; chain members are hidden, the head carries `acts`
    │           ├── endingQueries.js
    │           └── leaderboardQueries.js
    │
    ├── content/                       (being restructured: this listing is the state BEFORE the restructure)
    │   ├── index.js                   CHANGED: exports STORY only
    │   ├── story_builder.js           CHANGED: no arcs / CG manifest; chained tales stamped with stampChains
    │   ├── endings.js                 ENDINGS, EPILOGUES, FAILURE_ENDINGS
    │   ├── fallback_content.js
    │   └── story/
    │       ├── main_story.js          INTROS + CHECKPOINTS + ENDPOINT (the 100-page spine)
    │       ├── world.js               PHASES (fractions of the run) + LOCATIONS (flags, districts)
    │       ├── define.js              defineEvents(defaults, events)
    │       ├── random_events/         (file names as in your listing: verify against the real barrel)
    │       │   ├── index.js
    │       │   ├── re_global_filler.js
    │       │   ├── re_global_onetime.js
    │       │   ├── re_global_rumor.js
    │       │   ├── re_early_filler.js
    │       │   ├── re_early_onetime.js
    │       │   ├── re_early_danger.js
    │       │   ├── re_late_filler.js
    │       │   ├── re_late_onetime.js
    │       │   ├── re_late_danger.js
    │       │   └── vil_cloverleaf/
    │       │       ├── index.js
    │       │       ├── re_discovery.js
    │       │       ├── re_filler.js
    │       │       ├── re_one_time.js
    │       │       ├── re_danger.js
    │       │       └── re_rumor.js
    │       └── tales/
    │           ├── index.js
    │           ├── apprentice.js              standalone tale (node graph, free)
    │           ├── midnight_customer.js       standalone tale (flat, bought with gems)
    │           └── tl_rookie_adventurer.js    3-act chained sample (entry + 2 members). CHANGED: entry has gate.page.max 90,
    │                                          act 3 has chain_end: true. PLACEHOLDER TEST CONTENT
    │
    ├── hooks/
    │   ├── useTypewriter.js
    │   └── useVariants.js
    │
    ├── dev/                           OFF: not loaded (main.jsx glob is commented out). Still reads arcs / CGs; needs its own refactor
    │   ├── index.js
    │   ├── DevPanel.jsx
    │   ├── DevPanel.css
    │   ├── adapter.js
    │   ├── devStore.js
    │   ├── ui.jsx
    │   └── tabs/
    │       ├── StubTab.jsx
    │       ├── CheatsTab.jsx
    │       ├── ProgressTab.jsx
    │       ├── flags/
    │       │   ├── FlagsTab.jsx
    │       │   └── flagCatalog.js
    │       ├── timelines/
    │       │   ├── TimelineTab.jsx
    │       │   ├── EventPicker.jsx
    │       │   └── eventCatalog.js
    │       └── simulator/SimTab.jsx
    │
    └── ui/
        ├── style/
        │   ├── tokens.css
        │   ├── theme.css
        │   └── additions.css          CHANGED: --color-type-arc removed
        ├── layouts/
        │   ├── BaseScreen.jsx / .css  menu: header + content + navbar
        │   └── GameBase.jsx / .css    run: HUD + progress meter + event card + game nav
        ├── boot/
        │   ├── BootGate.jsx
        │   ├── BootLoadingScreen.jsx
        │   ├── DisclaimerScreen.jsx
        │   ├── NameInputModal.jsx
        │   ├── Boot.css
        │   └── NameInputModal.css
        ├── screens/
        │   ├── TitleScreen.jsx        + TitleScreen.css
        │   ├── MenuScreen.jsx / .css  CHANGED: no Gallery panel
        │   ├── MenuHomeContent.jsx
        │   ├── AnthologyScreen.jsx    CHANGED: tales only; chained tales show as one bundle card ("N ACTS")  + .css (rewritten)
        │   ├── CodexScreen.jsx        + .css
        │   ├── LeaderboardScreen.jsx  + .css
        │   └── AboutScreen.jsx        + .css
        └── components/
            ├── menu/
            │   ├── MenuHeader.jsx     CHANGED: no gallery title
            │   └── MenuNavBar.jsx     CHANGED: Settings + Codex / Anthology / Boards
            ├── modal/
            │   ├── modal.css          all modal styles, one file
            │   ├── ModalShell.jsx
            │   ├── ConfirmModal.jsx   + ConfirmModal.css
            │   ├── LevelUpModal.jsx
            │   ├── EndingModal.jsx
            │   ├── GameOverModal.jsx
            │   ├── RunStartModal.jsx
            │   └── RunEndStats.jsx
            ├── TopHUD.jsx             + TopHUD.css
            ├── EpilogueCard.jsx
            ├── EventCard.jsx          + EventCard.css   CHANGED: images read straight from `image`; no ARC label
            ├── ProgressMeter.jsx      + ProgressMeter.css   bar max = the 100-page baseline; stays full past 100
            ├── GameNav.jsx / .css     in-run dock: Settings + Status
            ├── RunLoadingScreen.jsx   the loading screen after "Initiate Search" (imported by GameBase)
            ├── SettingsPanelBody.jsx  + .css   CHANGED: text no longer mentions CGs / Arcs
            ├── StatAllocationCard.jsx
            ├── LegalReader.jsx        placeholder
            └── motionVariants.js

## Removed in the rebuild

src/content/story/arcs/                (whole folder: index.js, landlord/{index, ar_intro, chapter1, chapter2}.js)
src/content/cg_manifest.js
src/core/systems/helpers/imageRefHelpers.js
src/core/systems/queries/cgQueries.js
src/ui/screens/GalleryScreen.jsx + GalleryScreen.css

## Saved-data notes

- saveKey 'life_in_another_world' (the legacy repo's saves are ignored).
- Run state (auto-saved from runState.js): tale_cooldown_until, chains, chain_batch. Removed: active_arc, arc_states, arc_cooldowns, arc_global_cooldown_until, pacing.
- Profile fields (manual list, saveData.js PROFILE_KEYS): cg_collection and purchased_arcs removed.