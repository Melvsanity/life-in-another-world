import { useState } from 'react';
import { motion } from 'framer-motion';
import { STAT_LIMITS } from '../../../core/config/engine_defaults';
import { useGameStore } from '../../../core/store/gameStore';
import { modalOverlay, modalPop } from '../motionVariants';
import StatAllocationCard from '../StatAllocationCard';
import { useVariants } from '../../../hooks/useVariants';
import './modal.css';

const EMPTY = { str: 0, cha: 0, int: 0, vit: 0 };

export default function LevelUpModal() {
  const applyLevelUp = useGameStore((s) => s.applyLevelUp);
  // Frozen at mount so the exit animation doesn't flash the new numbers.
  const [snap] = useState(() => { const s = useGameStore.getState(); return { level: s.level, stats: s.stats, points: s.pending_stat_points }; });
  const [deltas, setDeltas] = useState(EMPTY);
  const room = Object.values(snap.stats).reduce((a, v) => a + Math.max(0, STAT_LIMITS.max - v), 0);
  const budget = Math.min(snap.points, room);
  const remaining = budget - Object.values(deltas).reduce((a, v) => a + v, 0);
  const overlay = useVariants(modalOverlay);
  const pop = useVariants(modalPop);

  return (
    <motion.div className="rm-backdrop" variants={overlay} initial="initial" animate="animate" exit="exit">
      <motion.div className="rm-panel" variants={pop} initial="initial" animate="animate" exit="exit">
        <p className="rm-title">Level Up</p>
        <p className="rm-subtitle">LEVEL {snap.level} - {snap.points} STAT POINTS</p>
        <StatAllocationCard stats={snap.stats} deltas={deltas} onChange={setDeltas} budget={budget} />
        <button className="rm-btn" onClick={() => applyLevelUp(deltas)} disabled={remaining > 0}>{remaining > 0 ? `ALLOCATE ${remaining} MORE` : 'CONTINUE'}</button>
      </motion.div>
    </motion.div>
  );
}
