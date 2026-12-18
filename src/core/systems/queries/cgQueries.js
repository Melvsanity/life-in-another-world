// src/core/systems/queries/cgQueries.js
export const resolveCgUnlocked = (id, unlocked) => unlocked.includes(id);
export const getNpcIdsWithVisibleCGs = (manifest) => [...new Set(manifest.map((c) => c.npc_id).filter(Boolean))];
