// src/ui/components/modal/RunResultsModal.jsx
// Points and run statistics, opened from the last page of the post-run flow.
import { motion } from 'framer-motion';
import { useGameStore } from '../../../core/store/gameStore';
import { modalOverlay, modalPop } from '../motionVariants';
import { useVariants } from '../../../hooks/useVariants';
import { FinalStats, ScoreBox } from './RunEndStats';
import './modal.css';

export default function RunResultsModal() {
  const subs = useGameStore((s) => s.current_sub_epilogues);
  const exitRun = useGameStore((s) => s.exitRun);
  const overlay = useVariants(modalOverlay);
  const pop = useVariants(modalPop);

  return (
    <motion.div className="rm-backdrop" variants={overlay} initial="initial" animate="animate" exit="exit">
      <motion.div className="rm-panel" variants={pop} initial="initial" animate="animate" exit="exit">
        <div className="rm-image-wrap"><div className="rm-image-fallback"><i className="ti ti-trophy" aria-hidden="true" /></div></div>
        <p className="rm-eyebrow">RUN COMPLETE</p>
        <h2 className="rm-title">Run Results</h2>
        <hr className="rm-divider" />
        <FinalStats />
        <ScoreBox extraRows={[['SUB-EPILOGUES UNLOCKED', subs.length]]} />
        <button className="rm-btn" onClick={() => exitRun()}>RETURN TO MENU →</button>
      </motion.div>
    </motion.div>
  );
}