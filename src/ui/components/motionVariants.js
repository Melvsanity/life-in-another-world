export function toInstant(variants) {
  const strip = ({ transition, ...state }) => state; // eslint-disable-line no-unused-vars
  const out = {};
  for (const [key, val] of Object.entries(variants)) out[key] = { ...val, transition: { duration: 0 } };
  if (variants.initial && variants.animate) out.initial = strip(variants.animate);
  return out;
}
export function getPanelVariants(animationsEnabled) {
  if (!animationsEnabled) return { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } };
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.16 } },
  };
}
export const fadeSlideUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
};
export const modalOverlay = {
  initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.2 } }, exit: { opacity: 0, transition: { duration: 0.15 } },
};
export const modalPop = {
  initial: { opacity: 0, scale: 0.9, y: 12 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 26 } },
  exit: { opacity: 0, scale: 0.94, y: 8, transition: { duration: 0.15 } },
};
export const tabContent = {
  initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } }, exit: { opacity: 0, y: -4, transition: { duration: 0.15 } },
};
export const staggerGrid = { initial: {}, animate: { transition: { staggerChildren: 0.05 } } };
export const gridItem = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
