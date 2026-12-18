// src/core/store/devOverrides.js
// No-op overrides the game consults. The dev folder replaces these while the dev tool is enabled.
export const devOverrides = {
  roll: () => ({ mode: 'off', fixed: 10 }),
  intro: () => null,
};