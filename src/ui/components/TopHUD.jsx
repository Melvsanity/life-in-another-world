// src/ui/components/TopHUD.jsx
import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { getPageDrain } from '../../core/systems/soulDrain';
import { getDrainRate } from '../../core/systems/soulDrain';
import { LEVEL_CONFIG } from '../../core/config/engine_defaults';
import { expToNext } from '../../core/systems/formulas/levelFormulas';
import './TopHUD.css';

const STAT_ORDER = ['str', 'cha', 'int', 'vit'];
const STAT_LABELS = { str: 'STR', cha: 'CHA', int: 'INT', vit: 'VIT' };

function formatCompact(n) {
  if (n == null) return '0';
  if (n < 100_000) return n.toLocaleString();
  if (n < 1_000_000) return `${Math.round(n / 1_000)}k`;
  return n >= 1_000_000_000 ? '999m+' : `${Math.round(n / 1_000_000)}m`;
}

const PopValue = memo(function PopValue({ value, className, format }) {
  return (
    <motion.span 
      key={value} 
      className={className} 
      initial={{ scale: 1.25, opacity: 0.5 }} 
      animate={{ scale: 1, opacity: 1 }} 
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {format ? format(value) : value}
    </motion.span>
  );
});

const StatBadge = memo(function StatBadge({ statKey }) {
  const value = useGameStore((s) => s.stats?.[statKey] ?? 0);
  return (
    <span className="hud-stat-badge">
      {STAT_LABELS[statKey]}
      <PopValue value={value} className="hud-stat-value" />
    </span>
  );
});

export default function TopHUD() {
  const host_name = useGameStore((s) => s.host_name || s.player_name || 'Adventurer');
  const gold = useGameStore((s) => s.gold ?? 0);
  const soul = useGameStore((s) => s.soul_essence ?? 0);
  const warn = useGameStore((s) => s.soul_zero_warning);
  const level = useGameStore((s) => s.level ?? 1);
  const drain = useGameStore((s) => (s.active_campaign ? getDrainRate(s) : 0));

  return (
    <header className="top-hud">
      {/* Row 1: Left = Name, Right = Stats */}
      <div className="hud-who">
        <span className="hud-name" title={host_name}>{host_name}</span>
      </div>

      <div className="hud-stats">
        {STAT_ORDER.map((k) => (
          <StatBadge key={k} statKey={k} />
        ))}
      </div>

      {/* Row 2: Left = Level & Dev Badge, Right = Gold & Soul Essence */}
      <div className="hud-level-group">
        <span className="hud-level-label">Lv.</span>
        <PopValue value={level} className="hud-level-value" />
      </div>

      <div className="hud-res-group">
        <span className="hud-res hud-gold" title="Gold">
          <i className="ti ti-coin" aria-hidden="true" />
          <PopValue value={gold} format={formatCompact} />
        </span>
        <span 
          className={`hud-res hud-soul ${warn || soul <= 0 ? 'hud-soul--warn' : ''}`} 
          title="Soul Essence"
        >
          <i className="ti ti-sparkles" aria-hidden="true" />
          <PopValue value={soul} />
          {drain > 0 && <small> −{Number(drain.toFixed(1))}</small>}
        </span>
      </div>
    </header>
  );
}