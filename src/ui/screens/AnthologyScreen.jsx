// Anthology: tales are bought with GEM, and owned tales can be included in or excluded from the run pool.
// A chained tale (head + chain_head members) shows as ONE block and is bought and toggled via its head.
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { STORY } from '../../core/data/content_registry';
import { isOwned, getTaleCards, getCompletionPercent } from '../../core/systems/queries/anthologyQueries';
import ConfirmModal from '../components/modal/ConfirmModal';
import { staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './AnthologyScreen.css';

const FALLBACK_IMAGE = '/assets/BannerFallback.png';

function Control({ item, owned, included, gems, onBuy, onToggle }) {
  if (owned) {
    return (
      <button type="button" role="switch" aria-checked={included} aria-label={`${item.title}: in run pool`} className="anth-switch" onClick={() => onToggle(item.id)}>
        <span>{included ? 'IN POOL' : 'EXCLUDED'}</span>
        <i className="anth-switch-track" aria-hidden="true" />
      </button>
    );
  }
  if (item.price == null) return <button className="anth-btn" disabled>COMING SOON</button>;
  return (
    <button className="anth-btn buy" onClick={() => onBuy(item)} disabled={gems < item.price} aria-label={`Buy ${item.title} for ${item.price} GEM`}>
      <i className="ti ti-diamond" aria-hidden="true" /> {item.price}
    </button>
  );
}

export default function AnthologyScreen() {
  const gems = useGameStore((s) => s.gems);
  const purchased_tales = useGameStore((s) => s.purchased_tales);
  const disabled_tales = useGameStore((s) => s.disabled_tales);
  const buyTale = useGameStore((s) => s.buyTale);
  const toggleTale = useGameStore((s) => s.toggleTale);

  const [pending, setPending] = useState(null); // kept after close so the exit animation keeps its text
  const [open, setOpen] = useState(false);
  const grid = useVariants(staggerGrid);
  const cell = useVariants(gridItem);

  const tales = useMemo(() => getTaleCards(STORY), []);
  const percent = getCompletionPercent(STORY, purchased_tales);
  const owned = tales.filter((t) => isOwned(t, purchased_tales));
  const inPool = owned.filter((t) => !disabled_tales.includes(t.id)).length;

  const ask = (item) => { setPending(item); setOpen(true); };
  const confirm = () => { if (pending) buyTale(pending.id); setOpen(false); };

  return (
    <div className="anthology-screen">
      <div className="anth-summary">
        <div><p className="anth-summary-title">{STORY.title}</p><p className="anth-summary-sub">{percent}% collected</p></div>
        <i className="ti ti-books anth-summary-icon" aria-hidden="true" />
      </div>

      <div className="anth-panel">
        {tales.length > 0 ? (
          <>
            <div className="anth-prog" role="progressbar" aria-valuemin={0} aria-valuemax={tales.length} aria-valuenow={owned.length}>
              <span className="anth-prog-label">OWNED</span>
              <div className="anth-prog-bar"><i style={{ width: `${(owned.length / tales.length) * 100}%` }} /></div>
              <span className="anth-prog-count">{owned.length} / {tales.length}</span>
            </div>
            <p className="anth-pool-note">{inPool} of {owned.length} owned tales in the run pool</p>
          </>
        ) : <p className="anth-empty-note">Nothing here yet.</p>}

        <motion.div className="anth-grid" variants={grid} initial="initial" animate="animate">
          {tales.map((t) => {
            const has = isOwned(t, purchased_tales);
            const included = !disabled_tales.includes(t.id);
            return (
              <motion.div key={t.id} variants={cell} className={`anth-block ${!has ? 'locked' : included ? '' : 'excluded'}`.trim()}>
                <img className="anth-img" src={t.image ?? FALLBACK_IMAGE} alt="" />
                {!has && <i className="ti ti-lock anth-lock" aria-hidden="true" />}
                {t.acts && <span className="anth-badge">{t.acts.length} ACTS</span>}
                <div className="anth-overlay">
                  <p className="anth-block-title" title={t.title}>{t.title}</p>
                  <Control item={t} owned={has} included={included} gems={gems} onBuy={ask} onToggle={toggleTale} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <ConfirmModal open={open} icon="ti-diamond" title={`Unlock “${pending?.title ?? ''}”?`} confirmLabel={`SPEND ${pending?.price ?? ''} GEM`} cancelLabel="CANCEL" onConfirm={confirm} onCancel={() => setOpen(false)}>
        You have <em>{gems} GEM</em>. This costs <em>{pending?.price} GEM</em> and can’t be refunded.
        {pending?.acts && <> Unlocks all {pending.acts.length} acts.</>}
      </ConfirmModal>
    </div>
  );
}