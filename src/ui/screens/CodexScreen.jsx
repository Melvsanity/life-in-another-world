// Codex: one scroll, three sections (Epilogues, Sub-Epilogues, Game Overs).
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { getAllEndings, getSeenEndingIds } from '../../core/systems/queries/endingQueries';
import { staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './CodexScreen.css';

const KIND_META = {
  main: { label: 'EPILOGUE', icon: 'ti-book-2' },
  sub_epilogue: { label: 'SUB-EPILOGUE', icon: 'ti-sparkles' },
  failure: { label: 'GAME OVER', icon: 'ti-skull' },
};
const SECTIONS = [
  { kind: 'main', label: 'EPILOGUES' },
  { kind: 'sub_epilogue', label: 'SUB-EPILOGUES' },
  { kind: 'failure', label: 'GAME OVERS' },
];

export default function CodexScreen() {
  const seen_epilogues = useGameStore((s) => s.seen_epilogues);
  const [selected, setSelected] = useState(null);
  const grid = useVariants(staggerGrid);
  const item = useVariants(gridItem);
  const endings = useMemo(() => getAllEndings(), []);
  const seen = useMemo(() => getSeenEndingIds(seen_epilogues), [seen_epilogues]);

  const found = endings.filter((e) => seen.has(e.id)).length;
  const pct = endings.length ? Math.round((found / endings.length) * 100) : 0;

  return (
    <div className="codex-screen">
      <div className="codex-panel">
        <div className="codex-summary">
          <div className="codex-summary-row"><span className="codex-summary-label">EPILOGUES</span><span className="codex-summary-count">{found} / {endings.length}</span></div>
          <div className="codex-bar" role="progressbar" aria-valuemin={0} aria-valuemax={endings.length} aria-valuenow={found}><i style={{ width: `${pct}%` }} /></div>
        </div>

        {SECTIONS.map((sec) => {
          const items = endings.filter((e) => e.kind === sec.kind);
          if (!items.length) return null;
          return (
            <div className="codex-section" key={sec.kind}>
              <div className="codex-section-head">
                <span className="codex-section-label">{sec.label}</span>
                <span className="codex-section-count">{items.filter((e) => seen.has(e.id)).length} / {items.length}</span>
              </div>
              <motion.div className="codex-list" variants={grid} initial="initial" animate="animate">
                {items.map((e) => {
                  const isSeen = seen.has(e.id);
                  return (
                    <motion.button key={e.id} variants={item} className={`codex-row ${isSeen ? 'seen' : 'locked'}`} onClick={() => isSeen && setSelected(e)} disabled={!isSeen} aria-label={isSeen ? e.title : 'Undiscovered'}>
                      <span className="codex-row-icon"><i className={`ti ${isSeen ? KIND_META[e.kind].icon : 'ti-lock'}`} aria-hidden="true" /></span>
                      <span className="codex-row-text">
                        <span className="codex-row-title">{isSeen ? e.title : '???'}</span>
                        <span className="codex-row-status">{isSeen ? KIND_META[e.kind].label : 'UNDISCOVERED'}</span>
                      </span>
                      {isSeen && <i className="ti ti-chevron-right codex-row-go" aria-hidden="true" />}
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          );
        })}
      </div>
      <AnimatePresence>{selected && <EpilogueModal key={selected.id} ending={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </div>
  );
}

function EpilogueModal({ ending, onClose }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const t = (d) => ({ duration: animationsOn ? d : 0, ease: 'easeOut' });
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const kind = KIND_META[ending.kind];
  return createPortal(
    <motion.div className="codex-modal-overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t(0.18)}>
      <motion.div className="codex-modal" role="dialog" aria-modal="true" aria-label={ending.title} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={t(0.2)}>
        <button className="codex-modal-close" onClick={onClose} aria-label="Close"><i className="ti ti-x" aria-hidden="true" /></button>
        <div className="codex-modal-tags">
          <span className="codex-tag"><i className={`ti ${kind.icon}`} aria-hidden="true" />{kind.label}</span>
          {ending.points != null && <span className="codex-tag dim">+{ending.points} PTS</span>}
        </div>
        <h2 className="codex-modal-title">{ending.title}</h2>
        <div className="codex-modal-text">{ending.text}</div>
      </motion.div>
    </motion.div>,
    document.body
  );
}