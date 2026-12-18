// src/ui/components/modal/EndingModal.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../../core/store/gameStore';
import { modalOverlay, modalPop } from '../motionVariants';
import { useVariants } from '../../../hooks/useVariants';
import { FinalStats, ScoreBox } from './RunEndStats';
import './modal.css';

function CardImage({ image, icon }) {
  return (
    <div className="rm-image-wrap">
      {image ? <img src={image} alt="" className="rm-image" /> : <div className="rm-image-fallback"><i className={`ti ${icon}`} aria-hidden="true" /></div>}
    </div>
  );
}

// Cards: each epilogue (if any) -> ending -> run stats.
export default function EndingModal({ ending }) {
  const subEndings = useGameStore((s) => s.current_epilogues);
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const exitRun = useGameStore((s) => s.exitRun);
  const [index, setIndex] = useState(0);
  const overlay = useVariants(modalOverlay);
  const pop = useVariants(modalPop);

  const cards = [
    ...subEndings.map((se, i) => ({ icon: 'ti-feather', eyebrow: `EPILOGUE ${i + 1} OF ${subEndings.length}`, title: se.title, text: se.text ?? '', image: se.image ?? null })),
    { icon: 'ti-flag-3', eyebrow: 'ENDING · RUN COMPLETE', title: ending?.title ?? 'The Run Ends', text: ending?.text ?? '', image: ending?.image ?? null },
    { icon: 'ti-trophy', eyebrow: 'RUN SUMMARY', title: 'Final Harvest', summary: true },
  ];
  const card = cards[index];
  const isLast = index === cards.length - 1;

  return (
    <motion.div className="rm-backdrop" variants={overlay} initial="initial" animate="animate" exit="exit">
      <motion.div className="rm-panel" variants={pop} initial="initial" animate="animate" exit="exit">
        <AnimatePresence mode="wait">
          <motion.div key={index} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: animationsOn ? 0.2 : 0 }}>
            <CardImage image={card.image} icon={card.icon} />
            <p className="rm-eyebrow">{card.eyebrow}</p>
            <h2 className="rm-title">{card.title}</h2>
            {card.text && <p className="rm-desc">{card.text}</p>}
            {card.summary && (
              <>
                <hr className="rm-divider" />
                <FinalStats />
                <ScoreBox extraRows={[['EPILOGUES UNLOCKED', subEndings.length]]} />
              </>
            )}
            <button className="rm-btn" onClick={() => (isLast ? exitRun() : setIndex((i) => i + 1))}>{isLast ? 'RETURN TO MENU →' : 'NEXT →'}</button>
          </motion.div>
        </AnimatePresence>
        {cards.length > 1 && (
          <div className="rm-dots">
            {cards.map((_, i) => <button key={i} className={`rm-dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} aria-label={`Go to card ${i + 1}`} />)}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}