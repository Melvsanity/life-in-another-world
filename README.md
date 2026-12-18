# Project: Life in Another World (Version 1)

# Life in Another World

**Life in Another World** is a text-based, choice-driven RPG set in an isekai fantasy world. You play a **parasitic slime** that needs a host to survive. You take over a merchant's body, gather **Soul Essence**, earn gold, and try to stay alive long enough to reach a good ending.

This repository contains **Version 1 (V1), the original implementation of the game**. It features a 100-page run structure, an RNG-driven event system, branching narratives, character attributes, resource management, and multiple possible story outcomes.

A future rebuild is planned, focusing on simplifying the game's systems, reducing unnecessary features, and creating a more streamlined gameplay experience.

This repository preserves the original version and its implementation. Future versions may differ significantly in mechanics, architecture, content, and features.

> In the engine the story is registered as `merchant_life` (save key `merchant-life-save`).

---

## Game Overview

Each playthrough consists of a 100-page run. The game uses an RNG-driven pool of events to determine what the player encounters throughout their journey.
Every run can feature different events, stories, and outcomes depending on random selection, player choices, character attributes, and accumulated flags.

Every run starts with a new randomly generated **host**: a name, four stats (STR, INT, CHA, VIT), and starting Gold and Soul Essence. The intro is picked from a pool, and the pages where checkpoints and the ending appear are rolled at the start of the run.

## Game Features

### UI Screens

- **Codex** – Records possible run outcomes, including endings, epilogues, and game overs.
- **Anthology** – Contains the stories, tales, and character arcs discovered throughout the game. Tales, chained tales, and arcs are bought with gems. Chained tales appear as one bundle.
- **Gallery** – Stores unlockable collectible CG images, grouped by arc.
- **Leaderboard** – Tracks player rankings based on accumulated run points.
- **Settings and About** – Text speed, font size, animations, difficulty, clear save data, and the legal text (Terms & Conditions, Privacy Policy).
- **Dev Panel** – Developer-only tools (see Developer Tools).

### Run Structure

The game follows a 100-page run structure.

- **Intro:** Always appears at page 1 of a run. The game randomly selects an intro from a pool, giving each playthrough a different starting point.
- **Main Story:** The spine of the run: the intro, the checkpoints, and the ending. It establishes the central narrative and introduces the player's journey.
- **Checkpoints:** Guaranteed story appearances that provide additional narrative and character development. Each checkpoint has a page range, and its page is rolled inside that range at the start of the run, so it always appears by the end of its range. Checkpoints are narrative pages, but their choices can carry costs and stat checks. Several checkpoints can land on the same page.
- **Ending:** Always appears at the end of a run. The outcome is determined by the player's gold, Soul Essence, stats, flags, and decisions throughout the playthrough.

### Event Scheduling

Between the fixed story beats, a scheduler picks each page's event. The first matching rule wins:

1. **Checkpoint** if one is due.
2. **Active arc:** its next chapter once the page gap has passed, otherwise a random filler.
3. **Arc start:** an owned arc whose opener flag is set and whose gap has passed.
4. **Opener lane and discovery lane:** a per-page chance that ramps up across the event's page window.
5. **Forced tale** after several random events in a row.
6. **Share roll:** a bucket is rolled from tales plus each random-event category, using weights that change by phase (early, mid, late).
7. **Scope pick:** location events versus generic ones, then weighted.
8. **Fallbacks:** relax cooldowns, then a quiet placeholder event.

Eligibility is controlled by `gate` (flags, soul, stats, page range) and `exclude` (flags, soul). Random events also have a cooldown, and a tale will not play twice in a row. All tuning values live in `src/core/config/engine_defaults.js`.

### Event Types

The game features three main types of events:

**1. Random Events**

- Selected from the event pool through RNG.
- Usually a single passage of text followed by a choice (flat structure), but a node graph also works.
- Each has a category:

| Category | Purpose |
|---|---|
| `filler` | Repeatable. Small gold, Soul, or EXP changes. |
| `danger` | Risk events. Must have a penalty path. |
| `one_time` | Excludes itself with a flag after it plays. |
| `rumor` | No rewards and no checks. Sets a lore flag. |
| `discovery` | Introduces a village or city. Played through its own lane. |

**2. Tales**

- Use a node-based structure (a flat structure also works).
- Each node contains narrative text and player choices.
- Choices can lead to other nodes until the event reaches its final node.
- Free by default or bought with gems in the Anthology.

Tales have two variations:

- **Standalone Tales:** Complete their entire story within a single page. They exclude themselves with a flag so they do not repeat in a run.
- **Chained Tales:** Use flags, gates, and exclusion conditions to continue or control their stories across multiple encounters. Only the first act (the head) is sold. Later acts point to it with `chain_head`, so buying the head unlocks the whole chain.

**3. Arcs**

- Bought with gems in the Anthology.
- Begin with an opener event (a hidden tale) that sets the arc's flag. The opener is played by the opener lane, whose chance ramps up across its page window and reaches 100% at the end, so an owned arc always starts.
- Continue as chapters, each waiting a minimum number of pages after the previous one. Random fillers play in between.
- Once triggered, the arc is guaranteed to reach its conclusion: the Endpoint waits for an active arc (up to 15 pages past page 100).
- Completing a chapter or an arc gives bonus EXP and points.

### World

World data lives in `src/content/story/world.js`.

- **Phases** (early, mid, late) are fractions of the run, so run length scales on its own. Events write a `phase` and the story builder turns it into a page gate.
- **Locations** are villages and cities with a page window, enter and deny flags, and (for cities) a pass flag and districts. A discovery event introduces a location, and its events are gated on its flags.
- **Reward tiers:** outcomes can use `small`, `medium`, and `large` instead of numbers. Tiered rewards scale with progression. Raw numbers, costs, and stat changes never scale.

### Player Resources

- **Soul Essence:** Represents the player's lifeline, the slime's own life force. It is rolled at the start of a run, some choices cost it, and some events restore it. Leaving a page at 0 sets a warning, and leaving the next page still at 0 is a game over. The Endpoint never ends in a game over.
- **Gold:** Used for event interactions and narrative flavor, including purchases, trading, bribes, and other expenses. Gold never drops below 0, and it counts toward the ending.

Choices can have an up-front `cost` of gold, Soul, or both. Unaffordable choices stay visible but are disabled.

### Character Stats

The player has four primary attributes, rolled per host:

| Stat | Attribute |
|---|---|
| STR | Strength |
| INT | Intelligence |
| CHA | Charisma |
| VIT | Vitality |

Character stats influence the weighting of success and failure when resolving player choices. A check's chance depends on the stat, the check's difficulty (easy, medium, hard), the event type, how far into the run the page is, and the game difficulty. Stats also gate some choices and events.

### Progression and Scoring

- **Levels:** EXP comes from tiered rewards, passed checks, and chapter or arc completion. Each level gives stat points to spend in a level-up screen.
- **Score:** Points are earned per choice (more for tales, arcs, and main story beats, and more for successful checks), plus bonuses for chapters, arcs, and new CGs. Endings, epilogues, and game overs add points.
- **Difficulty:** Three levels. Higher difficulty lowers check odds and multiplies the score.
- **Gems:** Score converts to gems at the end of a run. Gems buy Anthology content.
- **Lifetime stats:** Total and best score, Soul, and gold across finished runs.

### Saves

Saves are stored in the browser's local storage only. Nothing is sent to a server. Profile data (settings, purchases, unlocks, leaderboard) is always saved. A run in progress is saved too and can be resumed.

---

## Run Outcomes

A playthrough can lead to different outcomes depending on the player's decisions, accumulated flags, and remaining resources.

Possible outcomes include:

- **Endings:** Conclude the player's journey. Chosen at the Endpoint from gold, Soul Essence, stats, and flags. The most specific matching ending wins, and ties go to the first written.
- **Epilogues:** Provide additional context about what happens after an ending. Every epilogue that matches is shown.
- **Game Overs:** End the run when the player fails to survive (currently only Soul Essence depletion).

These outcomes are recorded in the Codex.

---

## Tech Stack

- React (Vite) and Zustand with persist middleware. Plain JavaScript, no TypeScript.
- Engine logic is pure functions in `src/core/systems/`, so it can run headless.
- Content is data, assembled by `src/content/story_builder.js` from files under `src/content/story/`.
- A dev-only validator warns about authoring mistakes such as soft-locks, unknown flags, and duplicate ids.

## Developer Tools

- **Dev Panel:** Cheats, run progress, flags, timeline, and a simulator. It can force a roll result or an intro.
- **tools/smoke.mjs:** Plays 300 headless runs and checks for soft-locks, negative economy, phase ranges, arc completion, early deaths, and category mix.
- **tools/rules.mjs:** Targeted rule tests for the scheduler, lanes, phases, the Soul-zero rule, and checkpoints.
- **tools/expand.mjs:** Tests for the build-time content expansion.

```bash
npx esbuild tools/smoke.mjs --bundle --platform=node --format=esm --outfile=tools/.out/smoke.mjs; node tools/.out/smoke.mjs
npx esbuild tools/rules.mjs --bundle --platform=node --format=esm --outfile=tools/.out/rules.mjs; node tools/.out/rules.mjs
```

---

## Project Direction

This repository represents the original version of *Life in Another World*.

A future rebuild is planned with the following goals:

- Simplify the overall game architecture.
- Reduce unnecessary or overly complicated systems, such as the layered scheduler.
- Streamline event creation and management.
- Focus on the core gameplay experience.
- Make the project easier to maintain and expand.

The rebuild may remove, redesign, or replace existing features. The original implementation will remain preserved in this repository as a reference for the game's development history.

---

## Development Status

This repository contains the original V1 implementation, including its game systems, event structures, narrative content, and user interface.

V1 is a working prototype (`v0.1`). Much of the story content is still placeholder or test data, and the late-phase random events are not written yet.

The planned rebuild will be developed separately.

---

*Life in Another World | Original Version (V1)*