// src/ui/components/GameNav.jsx
// In-run dock: Settings (slide-up panel) and Status (centered window).
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { LEVEL_CONFIG, STAT_LIMITS } from '../../core/config/engine_defaults';
import { expToNext } from '../../core/systems/formulas/levelFormulas';
import SettingsPanelBody from './SettingsPanelBody';
import './GameNav.css';

const panelVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.15 } },
};
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};
const windowVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.12 } },
};
const STATS = [['str', 'STR'], ['cha', 'CHA'], ['int', 'INT'], ['vit', 'VIT']];

function NavButton({ id, icon, label, active, onToggle }) {
  return (
    <button className={`nav-btn ${active ? 'active' : ''}`} onClick={() => onToggle(id)} aria-label={label} aria-pressed={active}>
      <i className={`ti ${icon} nav-icon`} aria-hidden="true" /><span className="nav-label">{label}</span>
    </button>
  );
}
function NavPanel({ title, onClose, children }) {
  return (
    <motion.div className="nav-panel" variants={panelVariants} initial="hidden" animate="visible" exit="exit">
      <div className="panel-header"><span className="panel-title">{title}</span><button className="panel-close" onClick={onClose} aria-label="Close">✕</button></div>
      <div className="panel-body">{children}</div>
    </motion.div>
  );
}

function LevelRing({ level, exp }) {
  const isMax = level >= LEVEL_CONFIG.maxLevel;
  const needed = expToNext(level, LEVEL_CONFIG);
  const pct = isMax ? 100 : Math.max(0, Math.min(100, (exp / needed) * 100));
  return (
    <div className="sm-lvl" role="progressbar" aria-label={`Level ${level}`} aria-valuemin={0} aria-valuemax={isMax ? 1 : needed} aria-valuenow={isMax ? 1 : exp}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle className="sm-lvl-track" cx="32" cy="32" r="29" />
        <circle className="sm-lvl-fill" cx="32" cy="32" r="29" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - pct} />
      </svg>
      <b className="sm-lvl-num">{level}</b>
      <small className="sm-lvl-exp">{isMax ? 'MAX' : `${exp}/${needed}`}</small>
    </div>
  );
}

function StatusModal({ onClose }) {
  const closeRef = useRef(null);
  const level = useGameStore((s) => s.level);
  const exp = useGameStore((s) => s.exp);
  const host = useGameStore((s) => s.host_name || s.player_name);
  const page = useGameStore((s) => s.current_page);
  const total = useGameStore((s) => s.active_campaign?.total_pages ?? 1);
  const gold = useGameStore((s) => s.gold);
  const soul = useGameStore((s) => s.soul_essence);
  const score = useGameStore((s) => s.run_score);
  const stats = useGameStore((s) => s.stats);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div className="sm-overlay" variants={overlayVariants} initial="hidden" animate="visible" exit="exit" onClick={onClose}>
      <motion.section className="sm-window" role="dialog" aria-modal="true" aria-labelledby="sm-title" variants={windowVariants} onClick={(e) => e.stopPropagation()}>
        <header className="sm-head">
          <h2 className="sm-title" id="sm-title">STATUS</h2>
          <button className="sm-close" ref={closeRef} onClick={onClose} aria-label="Close status">✕</button>
        </header>
        <div className="sm-body">
          <div className="sm-profile">
            <LevelRing level={level} exp={exp} />
            <div className="sm-who">
              <div className="sm-name">{host}</div>
              <div className="sm-sub">PAGE {Math.min(page, total)} / {total}</div>
            </div>
          </div>

          <div className="sm-res">
            <div><b className="sm-gold">{gold.toLocaleString()}</b><span>GOLD</span></div>
            <div><b className="sm-soul">{soul}</b><span>SOUL</span></div>
            <div><b>{score.toLocaleString()}</b><span>SCORE</span></div>
          </div>

          <div>
            <div className="sm-label">STATS</div>
            <div className="sm-stats">
              {STATS.map(([k, l]) => (
                <div key={k} className="sm-stat">
                  <div className="sm-stat-row"><span>{l}</span><b>{stats[k]}</b></div>
                  <div className="sm-bar"><i style={{ width: `${Math.min(100, (stats[k] / STAT_LIMITS.max) * 100)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

export default function GameNav() {
  const [active, setActive] = useState(null);
  const toggle = (id) => setActive((p) => (p === id ? null : id));
  const close = () => setActive(null);
  return (
    <>
      <AnimatePresence>
        {active === 'settings' && <NavPanel key="settings" title="⚙ SETTINGS" onClose={close}><SettingsPanelBody /></NavPanel>}
        {active === 'status' && <StatusModal key="status" onClose={close} />}
      </AnimatePresence>
      <nav className="bottom-nav" aria-label="Game menu">
        <div className="nav-dock">
          <NavButton id="settings" icon="ti-settings" label="settings" active={active === 'settings'} onToggle={toggle} />
          <NavButton id="status" icon="ti-user" label="status" active={active === 'status'} onToggle={toggle} />
        </div>
      </nav>
    </>
  );
}