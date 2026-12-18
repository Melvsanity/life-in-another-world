// Menu-side layout: header on top, navbar at the bottom, dynamic panel in the middle.
import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { getPanelVariants } from '../components/motionVariants';
import './BaseScreen.css';

export default function BaseScreen({ header, footer, className = '', children }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const variants = getPanelVariants(animationsOn);
  return (
    <motion.div className={`base-screen ${className}`.trim()} variants={variants} initial="initial" animate="animate" exit="exit">
      <header className="base-screen-header">{header}</header>
      <main className="base-screen-content">{children}</main>
      {footer && <footer className="base-screen-footer">{footer}</footer>}
    </motion.div>
  );
}
