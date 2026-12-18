This is my current plan for difficulty 

Future Feature: Difficulty-Based Soul Essence Consumption

Implement a difficulty-based Soul Essence consumption system for the 100-page text-based RPG.

- Easy: Soul Essence is consumed only at designated checkpoints. No per-page consumption.
- Normal: Consume 1 Soul Essence per page, plus additional consumption at checkpoints.
- Hard: Per-page consumption increases as the player progresses, plus additional checkpoint consumption.
- Extreme: High per-page consumption that increases aggressively with progression, plus additional checkpoint consumption. Include a configurable maximum consumption rate.

Requirements:

- Make consumption rates, progression curves, and checkpoint costs configurable per difficulty.
- Per-page consumption and checkpoint consumption must be calculated separately.
- Apply consumption automatically when advancing pages and triggering checkpoints.
- If the player's Soul Essence reaches zero, trigger Game Over according to the established symbiote survival lore.
- Balance consumption against expected Soul Essence rewards from events.
- Keep this feature modular so the difficulty settings can be adjusted without changing the core gameplay system.

This is a future feature proposal; do not implement it until requested.