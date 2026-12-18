// src/ui/layouts/GameBase.jsx
// Run layout: TopHUD + ProgressMeter + EventCard + its own GameNav. Modals overlay in priority order:
// game over -> ending -> level up.
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { getPanelVariants } from '../components/motionVariants';
import TopHUD from '../components/TopHUD';
import ProgressMeter from '../components/ProgressMeter';
import EventCard from '../components/EventCard';
import GameNav from '../components/GameNav';
import RunLoadingScreen from '../components/RunLoadingScreen';
import LevelUpModal from '../components/modal/LevelUpModal';
import EndingModal from '../components/modal/EndingModal';
import GameOverModal from '../components/modal/GameOverModal';
import './GameBase.css';

export default function GameBase() {
  const animations_enabled = useGameStore((s) => s.animations_enabled);
  const game_over = useGameStore((s) => s.game_over);
  const current_ending = useGameStore((s) => s.current_ending);
  // Between pages (no live event) with unspent points. Never mid-node.
  const showLevelUp = useGameStore((s) => s.pending_stat_points > 0 && !s.current_event);
  const loading = useGameStore((s) => s.run_loading);
  const variants = getPanelVariants(animations_enabled);

  // After Initiate Search: loading screen first, then the intro appears.
  if (loading) return <div className="game-screen"><RunLoadingScreen /></div>;

  return (
    <motion.div className="game-screen" variants={variants} initial="initial" animate="animate" exit="exit">
      <TopHUD />
      <ProgressMeter />
      <div className="game-content"><EventCard /></div>
      <GameNav />
      <AnimatePresence>
        {game_over ? <GameOverModal key="game-over" gameOver={game_over} />
          : current_ending ? <EndingModal key="ending" ending={current_ending} />
          : showLevelUp ? <LevelUpModal key="level-up" /> : null}
      </AnimatePresence>
    </motion.div>
  );
}