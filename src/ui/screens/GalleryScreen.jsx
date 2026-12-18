// Gallery: every CG in the manifest, sectioned by arc. Locked until unlocked in a run.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { STORY, CG_MANIFEST } from '../../core/data/content_registry';
import { resolveCgUnlocked, getNpcIdsWithVisibleCGs } from '../../core/systems/queries/cgQueries';
import { staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './GalleryScreen.css';

function CgImage({ src, alt, className, iconClass }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <i className={`ti ti-photo ${iconClass}`} aria-hidden="true" />;
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />;
}

function CardModal({ onClose, label, children }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const t = (d) => ({ duration: animationsOn ? d : 0, ease: 'easeOut' });
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return createPortal(
    <motion.div className="tcg-modal-overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t(0.18)}>
      <motion.div className="tcg-modal-wrapper" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 14, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.96 }} transition={t(0.2)}>
        <button className="tcg-modal-close" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}

function CgCard({ cg }) {
  return (
    <div className="tcg-fullart-card">
      <div className="tcg-card-foil" />
      <div className="tcg-fullart-bg">
        <CgImage src={cg.path} alt={cg.title || cg.id} className="tcg-fullart-img" iconClass="tcg-fullart-placeholder" />
        <div className="tcg-fullart-vignette" />
      </div>
      <div className="tcg-fullart-footer"><span>NO. #{cg.id.toUpperCase()}</span><span>✦ ✦ ✦</span></div>
    </div>
  );
}

export default function GalleryScreen() {
  const [selected, setSelected] = useState(null);
  const unlocked = useGameStore((s) => s.cg_collection?.unlocked ?? []);
  const animations_enabled = useGameStore((s) => s.animations_enabled);
  const grid = useVariants(staggerGrid);
  const item = useVariants(gridItem);

  const npcIds = getNpcIdsWithVisibleCGs(CG_MANIFEST);
  if (npcIds.length === 0) {
    return <div className="gallery-empty-note"><i className="ti ti-photo-off" aria-hidden="true" /><span>No CGs registered yet.</span></div>;
  }
  const total = CG_MANIFEST.length;
  const collected = CG_MANIFEST.filter((cg) => resolveCgUnlocked(cg.id, unlocked)).length;
  const pct = total ? Math.round((collected / total) * 100) : 0;

  return (
    <>
      <div className="gallery-cg-sections">
        <div className="gallery-summary">
          <div className="gallery-summary-left"><span className="gallery-summary-label">COLLECTED</span><span className="gallery-summary-count">{collected}/{total}</span></div>
          <div className="gallery-bar" role="progressbar" aria-label="CGs collected" aria-valuemin={0} aria-valuemax={total} aria-valuenow={collected}><i style={{ width: `${pct}%` }} /></div>
        </div>

        {npcIds.map((npcId) => {
          const arc = STORY.arcs.find((a) => a.id === npcId);
          const cgs = CG_MANIFEST.filter((cg) => cg.npc_id === npcId);
          return (
            <div className="gallery-section" key={npcId}>
              <div className="gallery-section-head">
                <span className="gallery-section-label">{(arc?.title ?? npcId).toUpperCase()}</span>
                <span className="gallery-section-count">{cgs.filter((c) => resolveCgUnlocked(c.id, unlocked)).length} / {cgs.length}</span>
              </div>
              <motion.div className="cg-grid" variants={grid} initial="initial" animate="animate">
                {cgs.map((cg) => {
                  const isUnlocked = resolveCgUnlocked(cg.id, unlocked);
                  const title = cg.title || cg.id;
                  return (
                    <motion.button key={cg.id} className={`cg-card ${isUnlocked ? 'unlocked' : 'locked'}`} variants={item} whileHover={isUnlocked && animations_enabled ? { y: -3 } : undefined} onClick={() => isUnlocked && setSelected(cg)} disabled={!isUnlocked} aria-label={isUnlocked ? title : 'Locked'}>
                      <div className="cg-card-media">
                        {isUnlocked ? <CgImage src={cg.path} alt={title} className="cg-card-img" iconClass="cg-card-icon" /> : <i className="ti ti-lock cg-card-icon" aria-hidden="true" />}
                      </div>
                      <div className="cg-card-overlay">
                        <div className="cg-card-title">{isUnlocked ? title : '???'}</div>
                        {!isUnlocked && <div className="cg-card-badge">UNDISCOVERED</div>}
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          );
        })}
      </div>
      <AnimatePresence>{selected && <CardModal key={selected.id} onClose={() => setSelected(null)} label={selected.title || selected.id}><CgCard cg={selected} /></CardModal>}</AnimatePresence>
    </>
  );
}
