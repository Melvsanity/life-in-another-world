# Rules for writing global random events

Global events live in `re_0_global_<category>.js` and carry no `phase` and no `location`. They can appear on any page, so they must read and pay out sensibly at page 5 and at page 90.

## Enforced by the validator (a warning shows in the dev console)

1. **No `phase`, `location` or `gate.page`.** The file's `defineEvents` sets only `category`.
2. **No `cost` on any choice.** A cost is a raw number and never scales, so it would be trivial late and ruinous early.
3. **Gold is a tier name or absent.** Write `gold_delta: 'small'` or `'-small'`, never `gold_delta: 25`.
4. **Rumors:** no checks, no rewards, every choice sets its `lore_<topic>_heard` flag, and the event excludes itself on that flag.
5. **One-time events:** exclude on a flag that an outcome actually sets.

## Writing rules (convention, not enforced)

6. **Name no item grades, prices or places in the text.** Not "Basic Healing Potion" or "25 g", and not a village, because the player may be in a different phase or location. Say "a restorative" or "a few coins".
7. **Tiers for gold, exp and penalties.** Use `'small'`, `'medium'` or `'large'` (`'-small'` to negate). They scale about 1×, 1.5× and 2× across early, mid and late.
8. **Soul on a repeatable event is a raw number (5 or 10), never a tier.** A tiered Soul gain would be farmable late. Penalties can stay tiers.
9. **Always include one free choice** with no cost, no requirement and no reward ("Wish him luck"). This prevents soft-locks at 0 gold.
10. **Stat checks use `dc: 'medium'`** unless there is a reason for another. Global events are the generic baseline, and hard checks belong in tier files.
11. **No danger category.** Danger is difficulty design, so it belongs in the `re_1` to `re_3` files.
12. **Ids:** `re_global_<name>`, unique across all content. Never rename an existing id, because saves and the Codex hold it.

# Where a random event goes

File names follow `re_<tier>_<category>.js`. The tier says WHEN the event can appear and HOW it pays. The category says WHAT kind of event it is. Location events live in their own folders (`vil_cloverleaf/`).

## Tiers

| Tier | File prefix | Page range | Pays with |
|---|---|---|---|
| 0 global | `re_0_global_` | the whole run (no `phase`) | tier names, no `cost`, no real gold |
| 1 early | `re_1_early_` | `phase: ['early', 'mid']` | real gold, costs allowed |
| 2 mid | `re_2_mid_` | `phase: ['mid', 'late']` | real gold, bigger amounts |
| 3 late | `re_3_late_` | `phase: 'late'` | real gold, checks on every choice, bigger penalties |
| location | `vil_<id>/`, `city_<id>/` | the location's `window` in `world.js` | real gold |

## Categories per tier

| Category | global | early / mid / late | location |
|---|---|---|---|
| filler (repeatable) | yes (tiers only) | yes (priced items, tolls, paid Soul) | yes |
| one_time | yes (stat events, tiered) | yes (paid Soul events) | yes |
| danger | **no** | **yes** (difficulty design lives here) | yes |
| rumor | **yes** | **no** (no rewards, so no difficulty) | yes |
| discovery | no | no | yes (one per location) |

## Which file does my event go in?

1. Does it only exist inside one village or city? Put it in that location's folder.
2. Is it danger? Put it in a tier file, `re_1` to `re_3`.
3. Is it a rumor? Put it in `re_0_global_rumor.js`.
4. Does it need a `cost` or a real item price? Put it in a tier file.
5. Otherwise, filler or one_time with tier names and no cost goes global.

## Rule of thumb for tiers
Write once and let it scale: global. Write for a specific difficulty: early, mid or late.

## Quick check before you save

- Does any choice have `cost`? Remove it.
- Is any `gold_delta` a bare number? Make it a tier.
- Does the text name an item, a price or a place? Rewrite it.
- Is there a choice that costs nothing and needs nothing? Add one.

After adding events, run `scale` (it checks the global rules on real content) and `smoke`.