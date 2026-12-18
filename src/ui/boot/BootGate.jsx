// src/ui/boot/BootGate.jsx
// Disclaimer, name and tagline are one-time (persisted flags in the store:
// disclaimer_accepted, name_setup_complete, intro_seen).
// The loading screen plays on every game launch. It is remembered per browser session
// (sessionStorage) only so that refreshing the same tab doesn't replay it.
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore, SAVE_KEY } from '../../core/store/gameStore';
import NameInputModal from './NameInputModal';
import DisclaimerScreen from './DisclaimerScreen';
import TaglineScreen from './TaglineScreen';
import BootLoadingScreen from './BootLoadingScreen';
import './Boot.css';

// Key string kept as-is so clearSaveData() (gameStore.js) still clears it.
export const INTRO_SEEN_KEY = `${SAVE_KEY}_intro_seen`;
const readLoaded = () => { try { return sessionStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch { return false; } };
const writeLoaded = () => { try { sessionStorage.setItem(INTRO_SEEN_KEY, '1'); } catch { /* storage unavailable: just replay next time */ } };

export default function BootGate({ children }) {
  const disclaimerAccepted = useGameStore((s) => s.disclaimer_accepted);
  const nameDone = useGameStore((s) => s.name_setup_complete);
  const introSeen = useGameStore((s) => s.intro_seen);
  const acceptDisclaimer = useGameStore((s) => s.acceptDisclaimer);
  const setPlayerName = useGameStore((s) => s.setPlayerName);
  const markIntroSeen = useGameStore((s) => s.markIntroSeen);
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const [loaded, setLoaded] = useState(readLoaded);

  const finishLoading = () => { writeLoaded(); setLoaded(true); };

  const step = !disclaimerAccepted ? 'disclaimer'
    : !nameDone ? 'name'
    : !introSeen ? 'tagline'
    : !loaded ? 'loading'
    : 'done';
  if (step === 'done') return <>{children}</>;

  const motionProps = { className: 'boot-step', initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: animationsOn ? 0.3 : 0, ease: 'easeInOut' } };
  return (
    <div className="boot-root">
      <AnimatePresence mode="popLayout">
        {step === 'disclaimer' && <motion.div key="disclaimer" {...motionProps}><DisclaimerScreen onAccept={acceptDisclaimer} /></motion.div>}
        {step === 'name' && <motion.div key="name" {...motionProps}><NameInputModal onConfirm={setPlayerName} /></motion.div>}
        {step === 'tagline' && <motion.div key="tagline" {...motionProps}><TaglineScreen onDone={markIntroSeen} /></motion.div>}
        {step === 'loading' && <motion.div key="loading" {...motionProps}><BootLoadingScreen onDone={finishLoading} /></motion.div>}
      </AnimatePresence>
    </div>
  );
}