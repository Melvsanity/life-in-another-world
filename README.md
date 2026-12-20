# Project: Life in Another World (Version 2, rebuild in progress)

# Life in Another World

**Life in Another World** is a text-based, choice-driven RPG set in an isekai fantasy world. You play a **parasitic slime** that needs a host to survive. You take over a merchant's body, gather **Soul Essence**, earn gold, and try to stay alive long enough to reach an ending.

This repository is the **rebuild** of the original game. The original implementation (V1) is preserved in a separate repository. The rebuild simplifies the systems: the Gallery and the Arc system were removed, run length is now dynamic, and Tales (standalone and chained) carry the long-form storytelling.

> In the engine the story is registered as `merchant_life` (save key `life_in_another_world`).

---

## Game Overview

A run is built around a **100-page baseline**. The game uses an RNG-driven pool of events to decide what the player encounters. Every run can differ depending on random selection, player choices, character attributes, and accumulated flags.

**The run is not a fixed length.** The ending only appears once the baseline ending page has been reached **and** no chained Tale is still unfinished. A run can therefore end on page 100, 120, 150, or later, depending on how many chains were triggered and how long they take to conclude. There is no hard maximum page.

Every run starts with a new randomly generated **host**: a name, four stats (STR, INT, CHA, VIT), and starting Gold and Soul Essence. The intro is picked from a pool, and the pages where checkpoints and the ending appear are rolled at the start of the run.

## Game Features

### UI Screens

- **Codex** – Records possible run outcomes, including endings, epilogues, and game overs.
- **Anthology** – Tales bought with gems. A chained Tale is shown as one bundle card and is bought once.
- **Leaderboard** – Tracks player rankings based on accumulated run points.
- **Settings and About** – Text speed, font size, animations, difficulty, clear save data, and the legal text.

Event images are part of the event content (events, nodes, and outcomes can carry an `image`). There is no Gallery.

### Run Structure

- **Intro:** Always appears on page 1. One intro is picked at random from a pool.
- **Main Story:** The spine of the run: the intro, the checkpoints, and the ending.
- **Checkpoints:** Guaranteed story appearances. Each has a page range, and its page is rolled inside that range at the start of the run, so it always appears by the end of its range. Their choices can carry costs and stat checks. Several checkpoints can land on the same page.
- **Ending:** The Endpoint is the last beat. It becomes available on its rolled page, but it **waits for every active chained Tale to conclude**. The ending is chosen from gold, Soul Essence, stats, and flags.
- **Progress bar:** Its maximum is the 100-page baseline. When a run goes past 100, the bar simply stays full and the page counter keeps increasing.

### Event Scheduling

Between the fixed story beats, a scheduler picks each page's event. The first matching rule wins:

1. **Checkpoint** if one is due. The Endpoint waits while any chain is active.
2. **Discovery lane:** a per-page chance, ramping up over the event's page window, to introduce a village or city.
3. **Share roll:** a bucket is rolled from Tales plus each random-event category, using weights that change by phase (early, mid, late).
4. **Scope pick:** location events versus generic ones, then uniform.
5. **Fallbacks:** relax cooldowns, then a quiet placeholder event.

Eligibility is controlled by `gate` (flags, soul, stats, page range) and `exclude` (flags, soul). Random events also have a cooldown. All tuning values live in `src/core/config/engine_defaults.js`.

### Event Types

**1. Random Events**

- Selected from the event pool through RNG.
- A page is a node graph (a single page is a one-node graph; a flat text-plus-choices event also works).
- Each has a category:

| Category | Purpose |
|---|---|
| `filler` | Repeatable. Small gold, Soul, or EXP changes. |
| `danger` | Risk events. Must have a penalty path. |
| `one_time` | Excludes itself with a flag after it plays. |
| `rumor` | No rewards and no checks. Sets a lore flag. |
| `discovery` | Introduces a village or city. Played through its own lane. |

**2. Tales**

Tales are free by default or bought with gems. They have two variations:

- **Standalone Tales** finish within a single event. They exclude themselves with a flag so they do not repeat in a run, and they never count toward the chain batch.
- **Chained Tales** continue across several encounters. The first event is the **entry**. Later events point at it with `chain_head`, and the final event is marked `chain_end: true`. Flags, gates, and exclusions decide which continuation or conclusion is eligible, and the RNG only picks among the eligible ones.

Chained Tale rules:

- **Run extension:** a chain starts when its entry is played and is *done* when its `chain_end` event is played. The run cannot end while any chain is active.
- **Entry window:** an entry may only be eligible in the first 90% of the baseline (authored with `gate.page.max`; the validator checks it). Pages 91 and later can only continue chains that are already active.
- **Multiple chains at once:** several chains can run at the same time and progress independently.
- **Equal chance:** every eligible Tale event (standalone, entry, or continuation) has the same chance of being picked. No chain is prioritized.
- **Tale cooldown:** after any Tale ends, no Tale can be rolled for a random 3 to 5 pages. The cooldown only decides *when* tales may join the roll again. It never forces a Tale and never cancels an active chain.
- **Batch limit:** at most 5 *different* chains can be triggered per batch (configurable). The counter tracks chains triggered, not chains still running. It resets once the batch is full and all of its chains have concluded.
- **Not guaranteed:** an owned chain may never appear in a run. It is only a candidate in the roll.

**Chain safety:**

- The story validator warns about chains with a missing `chain_end`, an entry that stays open past 90%, continuations that can never become eligible, and continuations that could expire.
- At runtime, a chain that can no longer continue (no event left to play, or every remaining gate unmet for 30 pages in a row) is **closed as failed and reported in the console**. It is never silently dropped, and it cannot keep a run open forever. A chain that is only waiting for the roll is never closed.

### World

World data lives in `src/content/story/world.js`.

- **Phases** (early, mid, late) are fractions of the run, so run length scales on its own. Events write a `phase` and the story builder turns it into a page gate.
- **Locations** are villages and cities with a page window, enter and deny flags, and (for cities) a pass flag and districts. A discovery event introduces a location, and its events are gated on its flags.
- **Reward tiers:** outcomes can use `small`, `medium`, and `large` instead of numbers. Tiered rewards scale with progression. Raw numbers, costs, and stat changes never scale.

### Player Resources

- **Soul Essence:** The slime's lifeline. It is rolled at the start of a run, some choices cost it, and some events restore it. Leaving a page at 0 sets a warning, and leaving the next page still at 0 is a **game over**, even while chains are still active. The Endpoint never ends in a game over.
- **Gold:** Purchases, trading, bribes, and other expenses. Gold never drops below 0, and it counts toward the ending.

Choices can have an up-front `cost` of gold, Soul, or both. Unaffordable choices stay visible but are disabled.

### Character Stats

| Stat | Attribute |
|---|---|
| STR | Strength |
| INT | Intelligence |
| CHA | Charisma |
| VIT | Vitality |

Stats are rolled per host. They influence the odds of success and failure when resolving choices, and they gate some choices and events. A check's chance depends on the stat, the check's difficulty (easy, medium, hard), the event type, how far into the run the page is, and the game difficulty.

### Progression and Scoring

- **Levels:** EXP comes from tiered rewards and passed checks. Each level gives stat points to spend in a level-up screen.
- **Score:** Points are earned per choice (more for Tales and main story beats, and more for successful checks). Endings, epilogues, and game overs add points.
- **Difficulty:** Three levels. Higher difficulty lowers check odds and multiplies the score.
- **Gems:** Score converts to gems at the end of a run. Gems buy Anthology content.

### Saves

Saves are stored in the browser's local storage only. Nothing is sent to a server. Profile data (settings, purchases, leaderboard) is always saved. A run in progress is saved too, including its chain state, and can be resumed.

---

## Run Outcomes

- **Endings:** Chosen at the Endpoint from gold, Soul Essence, stats, and flags. The most specific matching ending wins, and ties go to the first written.
- **Epilogues:** Additional context shown before the ending. Every epilogue that matches is shown.
- **Game Overs:** End the run when Soul Essence is depleted.

These outcomes are recorded in the Codex.

---

## Tech Stack

- React (Vite) and Zustand with persist middleware. Plain JavaScript, no TypeScript.
- Engine logic is pure functions in `src/core/systems/`, so it can run headless.
- Content is data, assembled by `src/content/story_builder.js` from files under `src/content/story/`.
- A dev-only validator warns about authoring mistakes such as soft-locks, unknown flags, duplicate ids, and broken chains.

## Developer Tools

The dev panel is switched off while the system is refactored.

| Script | What it checks |
|---|---|
| `tools/rules.mjs` | Rule tests: Soul-zero rule, checkpoints, scheduler, phases, lanes, Tale cooldown, chains, batch, run extension, and the runtime chain safeguard. |
| `tools/scale.mjs` | Progression scaling of tiered rewards. |
| `tools/expand.mjs` | Build-time content expansion. |
| `tools/smoke.mjs` | 300 headless runs. Checks soft-locks, economy, phase pages, and chain rules, and reports run length. It adds synthetic stress chains: set `SYNTH_CHAINS=0` to measure the real content alone. |

```bash
npx esbuild tools/rules.mjs  --bundle --platform=node --format=esm --outfile=tools/.out/rules.mjs;  node tools/.out/rules.mjs
npx esbuild tools/scale.mjs  --bundle --platform=node --format=esm --outfile=tools/.out/scale.mjs;  node tools/.out/scale.mjs
npx esbuild tools/expand.mjs --bundle --platform=node --format=esm --outfile=tools/.out/expand.mjs; node tools/.out/expand.mjs
npx esbuild tools/smoke.mjs  --bundle --platform=node --format=esm --outfile=tools/.out/smoke.mjs;  node tools/.out/smoke.mjs
```

Run all of them after engine or content changes.

---

## Project Direction

The rebuild aims to:

- Keep the architecture simple and easy to maintain.
- Make event creation and management straightforward.
- Focus on the core gameplay experience.

---

## Development Status

The rebuild is a work in progress.

- **Done:** Gallery and Arc systems removed. Chained Tales with run extension, Tale cooldown, batch limit, and chain safeguards.
- **Next:** Convert random events to the node structure, refactor the dev tool, and write real story content.
- Much of the story content is still placeholder or test data, and the late-phase random events are not written yet.

---

*Life in Another World | Version 2 (rebuild)*