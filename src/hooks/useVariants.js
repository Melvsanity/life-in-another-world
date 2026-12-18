import { useMemo } from 'react';
import { useGameStore } from '../core/store/gameStore';
import { toInstant } from '../ui/components/motionVariants';

export function useVariants(variants) {
  const enabled = useGameStore((s) => s.animations_enabled);
  return useMemo(() => (enabled ? variants : toInstant(variants)), [enabled, variants]);
}
