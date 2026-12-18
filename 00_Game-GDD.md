Game Design Document (GDD)

Working Title: Merchant in Another World

### 1\. Game Overview

* Genre: Text-Based RPG, Choice-Driven Survival, Roguelite

* Format: Portrait-oriented, text-based gameplay with character illustrations and collectible CGs.

* Structure: 100-page runs with randomized encounters, branching choices, and permanent progression.

Core Objective: Survive each run by managing resources, making decisions, earning Gold, and progressing through encounters while collecting Soul Crystals for permanent upgrades.

### 2\. Core Gameplay Loop

* Start a new run with a randomized host, stats, Gold, and Soul Essence.

* Progress through narrative events and make choices.

* Manage resources and distribute stat points.

* Manifest items using Soul Essence and sell them for Gold.

* Complete checkpoints and character encounters.

* Reach the endpoint or suffer a game over.

* Calculate run rewards and obtain Soul Crystals.

* Spend Soul Crystals on permanent upgrades and unlocks.

* Start another run.

### 3\. Player Stats and Resources

### Stats

| Stat | Gameplay Function                            |
| ---- | -------------------------------------------- |
| STR  | Physical combat and strength-based weapons.  |
| INT  | Magic and intelligence-based weapons.        |
| CHA  | Attack speed and charisma-related equipment. |
| VIT  | Defence and vitality-related equipment.      |

Leveling:

* Gain EXP through gameplay.

* Level up to receive stat points.

* Distribute stat points among the four attributes.

* Starting stats are randomized based on the unlocked host tier.

### Resources

| Resource      | Gameplay Function                           |
| ------------- | ------------------------------------------- |
| Gold          | Purchase goods and influence event choices. |
| Soul Essence  | Survival resource and ability fuel.         |
| Soul Crystals | Permanent progression currency.             |

Soul Essence:

* Consumed to sustain the player's core.

* Spent on Item Manifestation.

* Reaching zero normally results in a game over.

Soul Crystals:

* Obtained from run rewards.

* Used for evolution and permanent unlocks.

* Persist between runs.

### 4\. Run Structure

Each run consists of 100 pages divided into three progression phases.

| Phase      | Function                                                             |
| ---------- | -------------------------------------------------------------------- |
| Intro      | Randomly selected introduction and starting situation.               |
| Checkpoint | Major progression milestone triggered within a defined page range.   |
| Endpoint   | Determines the run's ending, calculates rewards, and resets the run. |

### Run Generation

At the beginning of each run:

* Randomly select an available host.

* Randomize starting stats, Gold, and Soul Essence according to the host's tier.

* Select an available introduction.

* Initialize the run's flags, resources, and progression.

### Run Reset

At the endpoint or game over:

* Calculate the run's results.

* Generate Soul Crystal rewards.

* Preserve permanent progression and unlocks.

* End the current host's run.

* Allow the player to start another run with a new host.

### 5\. Narrative Content System

| Content Type  | Function                                                  | Page Cost                 |
| ------------- | --------------------------------------------------------- | ------------------------- |
| Random Events | Standalone, reusable encounters.                          | 1                         |
| Tales         | Short narrative sequences controlled by flags and gates.  | 1 per node                |
| Arcs          | Character-focused stories divided into chapters.          | 1 per chapter             |
| Checkpoints   | Guaranteed progression events within defined page ranges. | Depends on implementation |
| Endings       | Determine the outcome of the current run.                 | Endpoint                  |
| Epilogues     | Conclude individual Tales or Arcs.                        | Depends on implementation |

### Content Rules

* Random Events do not require follow-up events.

* Tales can contain multiple connected nodes.

* Arcs contain multiple chapters and can have dedicated epilogues.

* Flags and gates control content availability and progression.

* Designated Tales and Arcs can unlock collectible CGs.

* Permanent content unlocks and collected CGs persist between runs.

### 6\. Item Manifestation and Economy

### Item Manifestation

Allows the player to spend Soul Essence to create physical items.

Examples:

* Potions

* Magical scrolls

* Enchanted runes

### Selling Items

* Manifested items can be sold for Gold.

* Item prices depend on their assigned values.

* Gold can be used to purchase goods and influence event choices.

Exact item costs, selling prices, and economic balancing remain to be defined.

### 7\. Status Window and Game Navigation

### Status Window

Displays the player's current information:

* Identity and evolution.

* Level and EXP.

* STR, INT, CHA, and VIT.

* Gold and Soul Essence.

* Available abilities.

### Game Navigation

Provides access to the game's main management interfaces:

* Status

* Inventory

* Equipment

* Available game features

### 8\. Permanent Progression

### Soul Crystal System

Soul Crystals are the primary currency for progression between runs.

They can unlock:

* Tales and additional narrative content.

* Permanent game features.

* Evolution stages.

### Evolution System

The player begins at Tier I: Hatchling.

Evolution unlocks stronger starting configurations and additional host tiers.

| Evolution Tier    | Starting Stats (Each) | Starting Gold | Starting Soul Essence |
| ----------------- | --------------------- | ------------- | --------------------- |
| I - Hatchling     | 3–6                   | 10–20         | 10–15                 |
| II - Riftling     | 5–10                  | 20–40         | 15–20                 |
| III - Riftstalker | 10–15                 | 40–60         | 20–30                 |
| IV - Riftweaver   | 15–20                 | 20–50         | 20–40                 |
| V - Riftborn      | 20–25                 | 60–120        | 30–50                 |

Values represent the current proposed starting ranges.

Evolution also expands the available host pool and introduction variations.

All evolutionary progress and purchased unlocks persist between runs.

### 9\. Future Features

| Feature             | Description                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Difficulty System   | Four modes: Easy, Normal, Hard, and Hell, affecting survival pressure and rewards.         |
| Combat System       | Automated battles against five tiers of monsters, using stats, equipment, and probability. |
| Equipment System    | Weapons and armor providing stat bonuses and combat modifiers.                             |
| Inventory Expansion | Item storage and equipment management.                                                     |
| Soul Resonance      | Extraction quality influenced by the extraction method and interactions.                   |
| Dimensional Travel  | Final evolutionary ability that unlocks travel between dimensions.                         |

### 10\. Design Goal

Create a replayable, choice-driven survival RPG built around resource management, randomized encounters, item trading, character stories, and permanent progression.

The main gameplay focus is balancing Soul Essence, Gold, and player attributes while progressing through each run, unlocking content, and evolving through repeated playthroughs.

Document separation going forward:

* Lore Bible: Worldbuilding, species, protagonist, abilities, Soul Essence, assimilation, and narrative rules.

* GDD: Gameplay mechanics, stats, resources, run structure, content systems, economy, UI, and progression.

* Future Features: Short descriptions of planned systems not yet implemented.

This keeps the GDD useful as a development reference without making it repeat the Lore Bible.