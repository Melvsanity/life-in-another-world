// src/dev/devStore.js
import { create } from 'zustand';

export const useDevStore = create((set) => ({
  rollMode: 'off', // 'off' | 'always_pass' | 'always_fail' | 'fixed'
  fixedRoll: 10,
  forcedIntroId: null, // null = random. Used by startRun while Dev Mode is on.
  setRollMode: (rollMode) => set({ rollMode }),
  setFixedRoll: (fixedRoll) => set({ fixedRoll }),
  setForcedIntroId: (forcedIntroId) => set({ forcedIntroId }),
}));