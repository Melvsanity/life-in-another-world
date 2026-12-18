// Anthology = purchases only. Tales and Arcs are bought with GEM; there are no enable/disable switches.
// A chained tale (head + chain_head members) shows as ONE card and is bought once via its head.
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { STORY } from '../../core/data/content_registry';
import { isOwned, getTaleCards, getArcCards, getCompletionPercent } from '../../core/systems/queries/anthologyQueries';
import ConfirmModal from '../components/modal/ConfirmModal';
import { tabContent, staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './AnthologyScreen.css';

const TABS = [{ id: 'tales', label: 'Tales' }, { id: 'arcs', label: 'Arcs' }];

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
  const purchased_arcs = useGameStore((s) => s.purchased_arcs);
  const buyTale = useGameStore((s) => s.buyTale);
  const buyArc = useGameStore((s) => s.buyArc);

  const [tab, setTab] = useState('tales');
  const [pending, setPending] = useState(null); // kept after close so the exit animation keeps its text
  const [open, setOpen] = useState(false);
  const panel = useVariants(tabContent);
  const grid = useVariants(staggerGrid);
  const row = useVariants(gridItem);

  const tales = useMemo(() => getTaleCards(STORY), []);
  const arcs = useMemo(() => getArcCards(STORY), []);
  const percent = getCompletionPercent(STORY, purchased_tales, purchased_arcs);

  const items = tab === 'arcs' ? arcs : tales;
  const purchased = tab === 'arcs' ? purchased_arcs : purchased_tales;
  const ownedCount = items.filter((i) => isOwned(i, purchased)).length;

  const ask = (kind) => (item) => { setPending({ kind, ...item }); setOpen(true); };
  const confirm = () => {
    if (pending?.kind === 'arc') buyArc(pending.id); else if (pending) buyTale(pending.id);
    setOpen(false);
  };

  return (
    <div className="anthology-screen">
      <div className="anth-summary">
        <div><p className="anth-summary-title">{STORY.title}</p><p className="anth-summary-sub">{percent}% collected</p></div>
        <i className="ti ti-books anth-summary-icon" aria-hidden="true" />
      </div>

      <div className="anth-tabs" role="tablist" aria-label="Anthology sections">
        {TABS.map((t) => <button key={t.id} className="anth-tab" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} className="anth-panel" role="tabpanel" variants={panel} initial="initial" animate="animate" exit="exit">
          {items.length > 0 && (
            <div className="anth-prog" role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={ownedCount}>
              <span className="anth-prog-label">OWNED</span>
              <div className="anth-prog-bar"><i style={{ width: `${(ownedCount / items.length) * 100}%` }} /></div>
              <span className="anth-prog-count">{ownedCount} / {items.length}</span>
            </div>
          )}
          {items.length === 0 && <p className="anth-empty-note">Nothing here yet.</p>}

          <motion.div className="anth-list" variants={grid} initial="initial" animate="animate">
            {tab === 'tales' && tales.map((t) => {
              const owned = isOwned(t, purchased_tales);
              if (t.acts) {
                return (
                  <motion.div key={t.id} variants={row} className={`anth-arc ${owned ? 'owned' : 'locked'}`}>
                    <div className="anth-arc-head">
                      <span className="anth-arc-avatar">{owned ? t.icon : <i className="ti ti-lock" aria-hidden="true" />}</span>
                      <div className="anth-tale-text"><p className="anth-arc-title">{t.title}</p><p className="anth-tale-status">{t.acts.length} ACTS</p></div>
                      <Control item={t} owned={owned} gems={gems} onBuy={ask('tale')} />
                    </div>
                    <ol className="anth-chapters">
                      {t.acts.map((a, i) => (
                        <li key={a.id} className={`anth-chapter ${owned ? '' : 'dim'}`.trim()}>
                          <span className="anth-chapter-n">{String(i + 1).padStart(2, '0')}</span>
                          <span className="anth-chapter-title">{owned ? a.title : '???'}</span>
                          {a.stub && <span className="anth-chapter-tag">COMING SOON</span>}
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
                  <Control item={t} owned={owned} gems={gems} onBuy={ask('tale')} />
                </motion.div>
              );
            })}
            {tab === 'arcs' && arcs.map((a) => {
              const owned = isOwned(a, purchased_arcs);
              return (
                <motion.div key={a.id} variants={row} className={`anth-arc ${owned ? 'owned' : 'locked'}`}>
                  <div className="anth-arc-head">
                    <span className="anth-arc-avatar">{owned ? a.icon : <i className="ti ti-lock" aria-hidden="true" />}</span>
                    <div className="anth-tale-text"><p className="anth-arc-title">{a.title}</p><p className="anth-tale-status">{a.chapters.length} {a.chapters.length === 1 ? 'CHAPTER' : 'CHAPTERS'}</p></div>
                    <Control item={a} owned={owned} gems={gems} onBuy={ask('arc')} />
                  </div>
                  <ol className="anth-chapters">
                    {a.chapters.map((c, i) => (
                      <li key={c.id} className={`anth-chapter ${owned ? '' : 'dim'}`.trim()}>
                        <span className="anth-chapter-n">{String(i + 1).padStart(2, '0')}</span>
                        <span className="anth-chapter-title">{owned ? c.title : '???'}</span>
                        {c.stub && <span className="anth-chapter-tag">COMING SOON</span>}
                      </li>
                    ))}
                  </ol>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <ConfirmModal open={open} icon="ti-diamond" title={`Unlock “${pending?.title ?? ''}”?`} confirmLabel={`SPEND ${pending?.price ?? ''} GEM`} cancelLabel="CANCEL" onConfirm={confirm} onCancel={() => setOpen(false)}>
        You have <em>{gems} GEM</em>. This costs <em>{pending?.price} GEM</em> and can’t be refunded.
        {pending?.acts && <> Unlocks all {pending.acts.length} acts.</>}
      </ConfirmModal>
    </div>
  );
}