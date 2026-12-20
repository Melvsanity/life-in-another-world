# Random Event Writing Instructions
 
Rules for authoring random events in a 100-page choice-driven RPG.
 
## 1. Game Context
The player is an Earthling reincarnated as a parasitic slime who survives by assimilating hosts and absorbing their memories, especially those of peddlers and merchants.
 
The game uses two types of event scope:
 
- **Global:** Encounters that can happen anywhere, such as traveling merchants, wandering adventurers, roadside incidents, and rumors.
- **Location:** Encounters exclusive to a specific village or city.

The random event system has two progression phases:
 
- **Early:** Pages 1–50.
- **Late:** Pages 51–100.

These phases determine event eligibility, difficulty, and reward progression. They are internal authoring classifications, not in-game terminology.

## 2. Event Structure, Categories, and Files
 
The random event system consists of three groups: Global, Early, and Late. Each group has exactly three categories.
 
### Global
 
Eligible on pages 1–100. Events must remain appropriate throughout the run.
 
Categories:
1. Filler
2. Rumor
3. One-time

Global events use tier-based gold rewards only. They cannot have gold costs or raw gold amounts.
 
### Early
Eligible on pages 1–50.
 
Categories:
1. Filler
2. Danger
3. One-time

Difficulty: Mostly easy, occasionally medium, and rarely hard.
Uses real gold amounts for costs, rewards, and penalties.
 
### Late
Eligible on pages 51–100.
 
Categories:
1. Filler
2. Danger
3. One-time

Difficulty: Mostly medium, with frequent hard checks and occasional easy checks.
Uses real gold amounts for costs, rewards, and penalties.
 
### Location
Location events are exclusive to a specific village or city. Their page eligibility comes from `world.js`.

Categories:
- Filler
- Danger
- Rumor
- One-time
- Discovery (one per location)

Location events use real gold amounts.

### File Structure

```text
random_events/
├── RE_Global_Fillers.js
├── RE_Global_Rumor.js
├── RE_Global_OneTime.js
├── RE_Early_Fillers.js
├── RE_Early_Danger.js
├── RE_Early_OneTime.js
├── RE_Late_Fillers.js
├── RE_Late_Danger.js
├── RE_Late_OneTime.js
└── locations/
    ├── vil_<id>/
    └── city_<id>/
```
 
Location files belong inside their respective location folders.
 
### Placement Rules
 
1. Settlement-exclusive encounter? Use its location folder.
2. General encounter that can happen anywhere? Use Global.
3. Early progression encounter? Use Early.
4. Late progression encounter? Use Late.
5. Rumor that can be heard anywhere? Use `RE_Global_Rumor.js`.
6. One-time encounters belong to the appropriate Global, Early, Late, or Location group.
7. Danger encounters belong to Early, Late, or Location according to their intended difficulty and context.
8. Do not create Global Danger events.

 
Global events have no phase or location restrictions. Early and Late events use their respective phase eligibility windows. Location events use the page windows defined in `world.js`.
 
## 3. Event Format and IDs
 
Use this format, one field per line. Omit unused optional fields.
 
```text
(n)

ID: "re_<scope>_<name>"
TITLE: <title>
TYPE: Filler event / Danger / Rumor / One-time
REPEATABLE: Yes / No
EXCLUDE: none (or a flag)

TEXT:
<setup>

CHOICE A: <choice label>
CHECK: <STAT, DC: easy|medium|hard> or none
REQUIRE: { flag: <flag> } (only if gated)
COST: Gold (<number>) (paid choices only)

ON SUCCESS:
<result text>
REWARD: +Gold (<number or tier>) / +Soul (<number>) / +EXP (<tier>) / none

ON FAILURE:
<result text>
PENALTY: -Gold (<number or tier>) / -Soul / -Stats / none
```
 
For `CHECK: none`, use a TEXT block instead of ON SUCCESS and ON FAILURE.
 
### ID Conventions
 
IDs must be unique across all content. Never rename existing IDs.
 
New events should follow these conventions:
 
- Random Events: `re_<name>`
- Location Random events: `re_<location_id>_<name>`
 
Existing Mid or Tier-based IDs must not be renamed simply to match the new conventions.
 
### Event Variants
 
- Create 2–3 variants of an encounter when useful.
- Variants may share titles but must have unique IDs.
- Variants must differ meaningfully in setup, stat requirements, or failure outcomes.
- Do not serve variants back to back.
- Never clone events under different titles merely to increase the event pool.

## 4. Global Event Rules
 
Global events live in `RE_Global_<category>.js`.
 
They have no phase, location, or `gate.page` restrictions and must make sense anywhere between pages 1–100.
 
### Validator Requirements
 
1. No phase, location, or `gate.page`.
2. No choice may have a gold cost.
3. Gold rewards and penalties use tier names only: `small`, `medium`, `large`, or their negative equivalents (`-small`, `-medium`, `-large`). Never use raw numbers.
4. Rumors have no checks or rewards. At least one choice sets the rumor flag, and the event excludes itself using that flag.
5. One-time events exclude themselves using a flag actually set by an outcome.

 
### Writing and Rewards
 
- Never mention item grades, specific prices, or specific places.
- Use generic terms such as "a restorative" or "a few coins."
- Avoid specific item names such as "potion" and settlement references such as "village" in Global filler text.
- Keep narration time-neutral. Avoid "tonight," "evening," "for the night," and references to earlier encounters.
- Global gold, EXP, and penalty tiers scale according to progression. Early uses approximately 1x values; Late uses approximately 1.5x–2x values.
- Repeatable Soul rewards use raw numbers, never tiers: 10 for intimate encounters and 5 for bitter extractions from dying or unconscious victims.
- Every Global event needs at least one genuinely free choice: no check, cost, reward, or penalty.
- Global checks normally use medium. Justify other difficulties.
- Hard checks belong in Early, Late, or Location events.
- Never create Global Danger events.
- Unchecked free rewards must be small. Medium rewards require a check.
- Never award Soul on failure.

 
### Global Reward Scaling
 
Global rewards use tier names rather than raw amounts.
 
The same tier can have different effective values depending on progression:
 
- Early: Base value (1x).
- Late: Approximately 1.5x–2x base value.

 
The event itself must not contain phase restrictions or phase-specific raw gold values.
 
## 5. Rumor System
 
Rumors foreshadow Danger events and unlock a safe or profitable option in the associated encounter.
 
Rumors belong to the Global group and can appear anywhere between pages 1–100.
 
### Flag Rules
 
- Each rumor uses exactly one flag: `lore_<topic>_heard`.
- Only the ask choice sets the flag and provides the full explanation.
- Walking away sets no flag.
- Rumor EXCLUDE uses the same flag set by the ask choice.
- The associated Danger event has a gated choice:

 
`REQUIRE: { flag: lore_<topic>_heard }`
 
- Gated choices must use `CHECK: none`.
- The gated choice must offer a meaningful advantage, such as avoiding a loss or gaining a small reward.

 
### Additional Rules
 
- Rumors have no checks or rewards.
- Both choices use `CHECK: none`.
- Keep the Global rumor file as one flat list, without phase headers.
- Keep rumor text time-neutral.
- Avoid phrases such as "further along the road" or "a short distance ahead."
- Aim for one rumor per foreshadowed Danger encounter, but not every Danger encounter needs a rumor.
- A Global rumor can foreshadow an Early or Late Danger event.
- The associated Danger event retains its own phase eligibility.
- Do not make hearing a rumor automatically trigger its associated Danger event.

 
## 6. Check Difficulty Progression
 
Difficulty should increase naturally as the player progresses.
 
The following distribution is an authoring target for check-based choices, not a mandatory RNG distribution.
 
### Early (Pages 1–50)
 
Target difficulty distribution:
 
- Easy: 65%
- Medium: 30%
- Hard: 5%

 
Rules:
 
- Mostly DC: easy.
- Occasional DC: medium for better rewards or more demanding actions.
- Hard checks should be rare.
- Safe unchecked choices are common.
- Failures usually mean losing opportunities.
- Occasional gold loss is acceptable.
- Avoid significant penalties.

 
### Late (Pages 51–100)
 
Target difficulty distribution:
 
- Easy: 10%
- Medium: 55%
- Hard: 35%

 
Rules:
 
- Mostly DC: medium.
- Hard checks are common, particularly for dangerous encounters and valuable opportunities.
- Easy checks remain appropriate for ordinary or less demanding actions.
- Safe unchecked choices are less common but allowed.
- Failures should have meaningful consequences appropriate to the encounter.
- Higher-risk choices should offer worthwhile rewards.

 
### Difficulty Guidelines
 
Difficulty must reflect the actual action being attempted, not simply the event's phase.
 
For example:
 
- Buying an ordinary item should not require a hard check just because the player is in Late.
- Escaping an organized ambush can reasonably require a hard check.
- Negotiating a valuable bulk order may require a medium or hard check depending on the circumstances.
- Inspecting an unfamiliar item may require an easy or medium check.

 
Do not make every choice require a check. Free choices should remain available when appropriate, especially when the player is making a safe or straightforward decision.
 
Late does not automatically mean dangerous. Ordinary encounters should still exist throughout the game.
 
## 7. Stat Balance
 
Target distribution:
 
- Danger: 60% STR/VIT, 40% CHA/INT.
- Filler: 20% STR/VIT, 80% CHA/INT.

 
Rules:
 
- STR/VIT dominate Danger encounters (physical threats, endurance, poison, escape).
- CHA/INT dominate Filler encounters (sales, haggling, inspecting, searching).
- Opposite combinations are occasionally allowed.
- Scams, such as diluted potions and fake injured people, favor INT/CHA.
- Balance scams with STR/VIT encounters.
- Avoid repeatedly using the same stat combination across consecutive events.
- One-time events should follow the stat distribution of their underlying encounter rather than being assigned a stat preference solely because they are one-time.

 
## 8. Costs, Items, and Penalties
 
Early, Late, and Location events use real gold amounts.
 
Global events use tier-based gold rewards and penalties only.
 
### Potion Prices
 

|Potion|Basic|Standard|Greater|
|---|---:|---:|---:|
|Healing|10 g|30 g|90 g|
|Recovery|8 g|25 g|70 g|
|Stamina|10 g|30 g|80 g|
|Mana|15 g|40 g|110 g|
|Antidote|10 g|28 g|75 g|
|Scent-Masking|8 g|22 g|Unavailable|
 
### Scroll Prices
 

|Scroll|Basic|Standard|Greater|
|---|---:|---:|---:|
|Light|6 g|18 g|Unavailable|
|Tracking|10 g|28 g|Unavailable|
|Preservation|8 g|22 g|Unavailable|
|Beast-Ward|12 g|35 g|90 g|
|Combat|25 g|65 g|160 g|
 
### Reward Bands
 

|Reward|Gold range|Typical transaction|
|---|---:|---|
|Small|5–20 g|One Basic item|
|Medium|25–60 g|One Standard item or Basic item bundle|
|Large|70–150 g|One Greater item or bulk order|
 
Reward amounts should reflect the actual transaction, risk, and difficulty involved.
 
Do not inflate rewards simply because an event belongs to Late. Higher rewards should be justified by greater difficulty, larger transactions, or more valuable opportunities.
 
### Haggling
 
- Successful haggle: Increase the base selling price by approximately 25–50%.
- Failed haggle: Sell at the base price or fail to sell entirely.
- Do not automatically punish every failed negotiation with gold loss.
- The requested price should remain reasonable relative to the item's established base price.

 
## 9. Writing Quality Guidelines
 
All random events should feel like natural encounters in a living fantasy world.
 
- Write in second-person present tense.
- Keep narration natural, engaging, and concise.
- Avoid robotic descriptions and repetitive opening structures.
- Give NPCs distinct personalities, motivations, and ways of speaking.
- Make choices meaningfully different rather than presenting superficial alternatives.
- Keep success and failure outcomes proportional to the attempted action.
- Avoid unnecessary exposition.
- Do not repeat information the player already knows.
- Avoid making every encounter revolve around combat, danger, or monetary rewards.
- Give ordinary encounters room to be entertaining, memorable, or occasionally humorous.
- Make the player's decisions feel consequential.

 
Every event should have a clear purpose, whether it provides an opportunity, introduces information, creates tension, develops the world, or simply offers an interesting interaction.
 
## 10. Outstanding Design Considerations
 
The following rules remain intentionally unresolved and must not be silently changed during event authoring.
 
### Farmable Unchecked Rewards
 
Small unchecked rewards may be farmable through repeatable events.
 
Before changing this behavior, determine whether:
 
- Small unchecked rewards remain allowed.
- Repeatable rewards require an easy check.
- Repeatable events use cooldowns or other restrictions to prevent excessive farming.

 
Do not independently change this rule without approval.
 
### Legacy Content
 
Existing events may still use older Mid or Tier-based IDs.
 
- Never rename existing IDs.
- Do not create new Mid-phase events.
- New content must follow the Early/Late structure.
- Preserve existing flags and references unless an explicit migration is requested.
- When updating old events, ensure their eligibility and behavior match the new system without breaking existing dependencies.