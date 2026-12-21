// src/ui/components/PostRunScreen.jsx
// Full-screen post-run flow: Epilogue -> Sub-Epilogues -> Run Results. Replaces the whole GameBase layout.
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { buildVars, interpolateText } from '../../core/systems/helpers/textHelpers';
import RunResultsModal from './modal/RunResultsModal';
import './PostRunScreen.css';

export default function PostRunScreen() {
  const ending = useGameStore((s) => s.current_epilogue);
  const subs = useGameStore((s) => s.current_sub_epilogues);
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const [vars] = useState(() => buildVars(useGameStore.getState())); // {host_name} etc. in text
  const [index, setIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const pages = [
    { icon: 'ti-flag-3', eyebrow: 'EPILOGUE', title: ending?.title ?? 'The Run Ends', text: ending?.text ?? '', image: ending?.image ?? null },
    ...subs.map((se, i) => ({ icon: 'ti-feather', eyebrow: `SUB-EPILOGUE ${i + 1} OF ${subs.length}`, title: se.title, text: se.text ?? '', image: se.image ?? null })),
  ];
  const page = pages[index];
  const isLast = index === pages.length - 1;

  return (
    <div className="pr-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={index} className="pr-body"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          transition={{ duration: animationsOn ? 0.25 : 0 }}
        >
          {page.image
            ? <img src={page.image} alt="" className="pr-image" />
            : <div className="pr-image-fallback"><i className={`ti ${page.icon}`} aria-hidden="true" /></div>}
          <p className="pr-eyebrow">{page.eyebrow}</p>
          <h2 className="pr-title">{page.title}</h2>
          <div className="pr-text">{interpolateText(page.text, vars)}</div>
        </motion.div>
      </AnimatePresence>

      <div className="pr-footer">
        <button className="pr-btn" onClick={() => (isLast ? setShowResults(true) : setIndex((i) => i + 1))}>
          {isLast ? 'RUN RESULTS →' : 'CONTINUE →'}
        </button>
        {!isLast && <button className="pr-skip" onClick={() => setShowResults(true)}>SKIP TO RESULTS</button>}
      </div>

      <AnimatePresence>{showResults && <RunResultsModal key="results" />}</AnimatePresence>
    </div>
  );
}