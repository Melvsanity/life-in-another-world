// src/core/systems/helpers/flagHelpers.js
export function flattenFlagUnlocks(flagsArr) {
  const out = [];
  (flagsArr ?? []).forEach((f) => {
    if (f.flag) out.push(f.flag);
    if (f.or) out.push(...f.or);
    if (f.and) out.push(...f.and);
  });
  return out;
}
