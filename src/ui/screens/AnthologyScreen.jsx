// Anthology = purchases only. Tales are bought with GEM; there are no enable/disable switches.
// A chained tale (head + chain_head members) shows as ONE card and is bought once via its head.
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { STORY } from '../../core/data/content_registry';
import { isOwned, getTaleCards, getCompletionPercent } from '../../core/systems/queries/anthologyQueries';
import ConfirmModal from '../components/modal/ConfirmModal';
import { staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './AnthologyScreen.css';

function Control({ item, owned, gems, onBuy }) {
  if (owned) return <span className="anth-owned-tag"><i className="ti ti-check" aria-hidden="true" /> OWNED</span>;
  if (item.price == null) return <span className="anth-owned-tag">TBD</span>;
  const short = gems < item.price;
  return (
    <button className={`anth-chip ${short ? 'no' : ''}`} onClick={() => onBuy(item)} disabled={short} aria-label={`Buy ${item.title} for ${item.price} GEM`}>
      <i className="ti ti-diamond" aria-hidden="true" />{item.price}
    </button>
  );
}

export default function AnthologyScreen() {
  const gems = useGameStore((s) => s.gems);
  const purchased_tales = useGameStore((s) => s.purchased_tales);
  const buyTale = useGameStore((s) => s.buyTale);

  const [pending, setPending] = useState(null); // kept after close so the exit animation keeps its text
  const [open, setOpen] = useState(false);
  const grid = useVariants(staggerGrid);
  const row = useVariants(gridItem);

  const tales = useMemo(() => getTaleCards(STORY), []);
  const percent = getCompletionPercent(STORY, purchased_tales);
  const ownedCount = tales.filter((t) => isOwned(t, purchased_tales)).length;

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
          <div className="anth-prog" role="progressbar" aria-valuemin={0} aria-valuemax={tales.length} aria-valuenow={ownedCount}>
            <span className="anth-prog-label">OWNED</span>
            <div className="anth-prog-bar"><i style={{ width: `${(ownedCount / tales.length) * 100}%` }} /></div>
            <span className="anth-prog-count">{ownedCount} / {tales.length}</span>
          </div>
        ) : <p className="anth-empty-note">Nothing here yet.</p>}

        <motion.div className="anth-list" variants={grid} initial="initial" animate="animate">
          {tales.map((t) => {
            const owned = isOwned(t, purchased_tales);
            if (t.acts) {
              return (
                <motion.div key={t.id} variants={row} className={`anth-chain ${owned ? 'owned' : 'locked'}`}>
                  <div className="anth-chain-head">
                    <span className="anth-chain-avatar">{owned ? t.icon : <i className="ti ti-lock" aria-hidden="true" />}</span>
                    <div className="anth-tale-text"><p className="anth-chain-title">{t.title}</p><p className="anth-tale-status">{t.acts.length} ACTS</p></div>
                    <Control item={t} owned={owned} gems={gems} onBuy={ask} />
                  </div>
                  <ol className="anth-acts">
                    {t.acts.map((a, i) => (
                      <li key={a.id} className={`anth-act ${owned ? '' : 'dim'}`.trim()}>
                        <span className="anth-act-n">{String(i + 1).padStart(2, '0')}</span>
                        <span className="anth-act-title">{owned ? a.title : '???'}</span>
                        {a.stub && <span className="anth-act-tag">COMING SOON</span>}
                      </li>
                    ))}
                  </ol>
                </motion.div>
              );
            }
            return (
              <motion.div key={t.id} variants={row} className={`anth-tale-row ${owned ? '' : 'locked'}`.trim()}>
                <span className="anth-tale-icon">{owned ? t.icon : <i className="ti ti-lock" aria-hidden="true" />}</span>
                <div className="anth-tale-text"><p className="anth-tale-title">{t.title}</p><p className="anth-tale-status">{owned ? 'OWNED' : t.price == null ? 'COMING SOON' : 'LOCKED'}</p></div>
                <Control item={t} owned={owned} gems={gems} onBuy={ask} />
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