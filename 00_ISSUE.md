
---
The player's level cap and EXP progression curve need adjustment and balancing.

---
- update the loading screen

- balance the point system
- balance the reward system

---

--- bg: #14141c

---

npx esbuild tools/content.mjs --bundle --platform=node --format=esm --outfile=tools/.out/content.mjs; node tools/.out/content.mjs

  tools\.out\content.mjs  158.1kb

Done in 15ms

CONTENT: 3 intros, 3 checkpoints, 157 random events, 35 tale events
┌────────────┬────────┬──────────┬───────┬────────┬───────────┐
│ (index)    │ filler │ one_time │ rumor │ danger │ discovery │
├────────────┼────────┼──────────┼───────┼────────┼───────────┤
│ global     │ 24     │ 10       │ 5     │        │           │
│ early      │ 22     │ 10       │       │ 15     │           │
│ late       │ 15     │ 10       │       │ 11     │           │
│ cloverleaf │ 21     │ 4        │ 6     │ 3      │ 1         │
└────────────┴────────┴──────────┴───────┴────────┴───────────┘
┌────────────────────────┬──────┬────────┐
│ (index)                │ acts │ price  │
├────────────────────────┼──────┼────────┤
│ tale_apprentice        │ 1    │ 'free' │
│ tale_midnight_customer │ 1    │ 80     │
│ tale_rookie_1          │ 3    │ 40     │
│ tale_dummy_1_1         │ 3    │ 'free' │
│ tale_dummy_2_1         │ 3    │ 'free' │
│ tale_dummy_3_1         │ 3    │ 'free' │
│ tale_dummy_4_1         │ 3    │ 'free' │
│ tale_dummy_5_1         │ 3    │ 'free' │
│ tale_dummy_6_1         │ 3    │ 'free' │
│ tale_dummy_7_1         │ 3    │ 'free' │
│ tale_dummy_8_1         │ 3    │ 'free' │
│ tale_dummy_9_1         │ 3    │ 'free' │
│ tale_dummy_10_1        │ 3    │ 'free' │
└────────────────────────┴──────┴────────┘

ERRORS (0)

WARNINGS (4)
  - Flag 'lore_honey_trap_heard' is read by 're_danger_honey_trap' but no outcome ever sets it.
  - Flag 'lore_diluted_potion_heard' is read by 're_danger_peddler_new_formula' but no outcome ever sets it.
  - Flag 'lore_counterfeit_potions_heard' is read by 're_danger_peddler_cheap_potions' but no outcome ever sets it.
  - Flag 'lore_bandit_ambush_heard' is read by 're_danger_cry_for_help' but no outcome ever sets it.

---

npx esbuild tools/engine.mjs --bundle --platform=node --format=esm --outfile=tools/.out/engine.mjs; node tools/.out/engine.mjs

  tools\.out\engine.mjs  247.6kb

Done in 22ms

RULE TESTS: 222 passed, 0 failed

════ REAL CONTENT: 300/300 runs OK, difficulty 1 ════
Outcomes (%) {
  ending_prosperous: 12.3,
  ending_default: 87,
  failure_soul_depleted: 0.3,
  ending_devoted: 0.3
}
Game overs 0.3% | on or before page 5: 0
Run length (finished): past 100: 49.2% | past 120: 7.7% | past 150: 0%
┌─────────────────────────┬───────┬─────┬─────┬─────┬─────┐
│ (index)                 │ avg   │ p10 │ p50 │ p90 │ max │
├─────────────────────────┼───────┼─────┼─────┼─────┼─────┤
│ run length              │ 105.8 │ 100 │ 100 │ 118 │ 145 │
│ tale pages per run      │ 13.7  │ 10  │ 14  │ 17  │ 20  │
│ chains per run          │ 4.1   │ 3   │ 4   │ 5   │ 6   │
│ pages to finish a chain │ 32    │ 12  │ 29  │ 57  │ 104 │
│ end level               │ 3.4   │ 3   │ 3   │ 4   │ 5   │
│ end Soul                │ 51    │ 28  │ 52  │ 72  │ 109 │
│ lowest Soul             │ 23.1  │ 17  │ 23  │ 29  │ 30  │
│ end gold                │ 296.6 │ 86  │ 289 │ 521 │ 824 │
│ death page              │ 93    │ 93  │ 93  │ 93  │ 93  │
│ score                   │ 260.8 │ 226 │ 255 │ 304 │ 360 │
│ gems                    │ 2.1   │ 2   │ 2   │ 3   │ 3   │
└─────────────────────────┴───────┴─────┴─────┴─────┴─────┘
Random category mix by phase (%)
┌─────────┬──────────┬───────────┬────────┬────────┬───────┐
│ (index) │ one_time │ discovery │ filler │ danger │ rumor │
├─────────┼──────────┼───────────┼────────┼────────┼───────┤
│ early   │ 26.9     │ 2.4       │ 45.8   │ 14.3   │ 10.7  │
│ late    │ 17.9     │           │ 42.3   │ 36.4   │ 3.4   │
└─────────┴──────────┴───────────┴────────┴────────┴───────┘
Pool empty: 0%
Most plays of one random event in a run { avg: 3.5, p10: 3, p50: 3, p90: 4, max: 6 }
Tale and discovery reach
┌─────────────────────────┬────────┬──────────┐
│ (index)                 │ runs % │ avg page │
├─────────────────────────┼────────┼──────────┤
│ tale_apprentice         │ 75.7   │ 61.7     │
│ tale_midnight_customer  │ 69.3   │ 58.9     │
│ tale_rookie_1           │ 40     │ 42.1     │
│ tale_rookie_2           │ 40     │ 58.9     │
│ tale_rookie_3           │ 40     │ 71.5     │
│ tale_dummy_1_1          │ 38.3   │ 40.5     │
│ tale_dummy_1_2          │ 38.3   │ 58.7     │
│ tale_dummy_1_3          │ 38.3   │ 73.2     │
│ tale_dummy_2_1          │ 35     │ 39.2     │
│ tale_dummy_2_2          │ 35     │ 57.7     │
│ tale_dummy_2_3          │ 35     │ 71       │
│ tale_dummy_3_1          │ 33.7   │ 39.6     │
│ tale_dummy_3_2          │ 33.7   │ 56.5     │
│ tale_dummy_3_3          │ 33.7   │ 73       │
│ tale_dummy_4_1          │ 37.7   │ 37.1     │
│ tale_dummy_4_2          │ 37.7   │ 55       │
│ tale_dummy_4_3          │ 37.7   │ 71.6     │
│ tale_dummy_5_1          │ 33     │ 40.3     │
│ tale_dummy_5_2          │ 33     │ 57.5     │
│ tale_dummy_5_3          │ 33     │ 72.1     │
│ tale_dummy_6_1          │ 38.3   │ 39.6     │
│ tale_dummy_6_2          │ 38.3   │ 58.1     │
│ tale_dummy_6_3          │ 38.3   │ 72.6     │
│ tale_dummy_7_1          │ 35.7   │ 43.6     │
│ tale_dummy_7_2          │ 35.7   │ 60.7     │
│ tale_dummy_7_3          │ 35.7   │ 74.6     │
│ tale_dummy_8_1          │ 35.3   │ 44.1     │
│ tale_dummy_8_2          │ 35.3   │ 61.1     │
│ tale_dummy_8_3          │ 35.3   │ 76.5     │
│ tale_dummy_9_1          │ 38.3   │ 41.9     │
│ tale_dummy_9_2          │ 38.3   │ 57.5     │
│ tale_dummy_9_3          │ 38.3   │ 72       │
│ tale_dummy_10_1         │ 41.7   │ 38.6     │
│ tale_dummy_10_2         │ 41.7   │ 57.6     │
│ tale_dummy_10_3         │ 41.7   │ 70.8     │
│ re_cloverleaf_discovery │ 100    │ 9.4      │
└─────────────────────────┴────────┴──────────┘