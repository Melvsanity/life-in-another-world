import { motion } from 'framer-motion';
import { useGameStore } from '../../../core/store/gameStore';
import { modalOverlay, modalPop } from '../motionVariants';
import { useVariants } from '../../../hooks/useVariants';
import { FinalStats, ScoreBox } from './RunEndStats';
import './modal.css';

export default function GameOverModal({ gameOver }) {
  const failure = useGameStore((s) => s.current_failure_epilogue);
  const exitRun = useGameStore((s) => s.exitRun);
  const overlay = useVariants(modalOverlay);
  const pop = useVariants(modalPop);

  return (
    <motion.div className="rm-backdrop" variants={overlay} initial="initial" animate="animate" exit="exit">
      <motion.div className="rm-panel danger" variants={pop} initial="initial" animate="animate" exit="exit">
        <div className="rm-image-wrap"><div className="rm-image-fallback"><i className="ti ti-alert-triangle" aria-hidden="true" /></div></div>
        <div className="rm-badge-row"><span className="rm-badge">{gameOver.reason?.replace(/_/g, ' ').toUpperCase() ?? 'GAME OVER'}</span></div>
        <p className="rm-subtitle">PAGE {gameOver.page}</p>
        <h2 className="rm-title">{failure?.title ?? 'Game Over'}</h2>
        {failure?.text && <p className="rm-desc">{failure.text}</p>}
        <hr className="rm-divider" />
        <FinalStats />
        <ScoreBox />
        <button className="rm-btn danger" onClick={() => exitRun()}>RETURN TO MENU →</button>
      </motion.div>
    </motion.div>
  );
}
