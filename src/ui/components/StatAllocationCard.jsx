// Controlled: LevelUpModal owns the allocation. Display-only `stats`.
import { STAT_LIMITS } from '../../core/config/engine_defaults';

const ORDER = ['str', 'cha', 'int', 'vit'];
const LABELS = { str: 'STR', cha: 'CHA', int: 'INT', vit: 'VIT' };

export default function StatAllocationCard({ stats, deltas, onChange, budget }) {
  const remaining = budget - Object.values(deltas).reduce((a, v) => a + v, 0);
  const adjust = (stat, dir) => {
    if (dir > 0 && (stats[stat] ?? 2) + deltas[stat] >= STAT_LIMITS.max) return;
    const next = deltas[stat] + dir;
    if (next < 0 || (dir > 0 && remaining <= 0)) return;
    onChange({ ...deltas, [stat]: next });
  };
  return (
    <div className="rm-card">
      <div className="rm-card-title"><i className="ti ti-chart-arrows-vertical" aria-hidden="true" /> STAT ALLOCATION</div>
      {ORDER.map((stat) => {
        const cur = stats[stat] ?? 2, d = deltas[stat];
        return (
          <div className="rm-row rm-stat-row" key={stat}>
            <span className="rm-label">{LABELS[stat]}</span>
            <span className="rm-stat-current">{cur}{d > 0 && <> <span className="rm-stat-arrow">→</span> <span className="rm-stat-new">{cur + d}</span></>}</span>
            <div className="rm-stat-controls">
              <button type="button" className="rm-stat-btn" onClick={() => adjust(stat, -1)} disabled={d <= 0} aria-label={`Decrease ${LABELS[stat]}`}>−</button>
              <span className="rm-stat-value">+{d}</span>
              <button type="button" className="rm-stat-btn" onClick={() => adjust(stat, 1)} disabled={remaining <= 0 || cur + d >= STAT_LIMITS.max} aria-label={`Increase ${LABELS[stat]}`}>+</button>
            </div>
          </div>
        );
      })}
      <div className="rm-row rm-stat-remaining"><span className="rm-label">POINTS REMAINING</span><span className={`rm-value ${remaining > 0 ? 'owed' : ''}`}>{remaining}</span></div>
    </div>
  );
}
