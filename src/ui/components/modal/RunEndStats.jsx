// Shared by RunResultsModal and GameOverModal.
import { useGameStore } from '../../../core/store/gameStore';

export function FinalStats() {
  const gold = useGameStore((s) => s.gold);
  const soul = useGameStore((s) => s.soul_essence);
  const host = useGameStore((s) => s.host_name);
  return (
    <div className="rm-stat-block">
      {host && <div className="rm-row"><span className="rm-label">HOST</span><span className="rm-value">{host}</span></div>}
      <div className="rm-row"><span className="rm-label">FINAL GOLD</span><span className="rm-value">{gold.toLocaleString()}</span></div>
      <div className="rm-row"><span className="rm-label">SOUL ESSENCE</span><span className="rm-value">{soul}</span></div>
    </div>
  );
}

export function ScoreBox({ extraRows = [] }) {
  const score = useGameStore((s) => s.run_score);
  const gems = useGameStore((s) => s.current_run_gems_earned);
  return (
    <div className="rm-score-box">
      <div className="rm-row"><span className="rm-label">RUN SCORE</span><span className="rm-value">{score.toLocaleString()}</span></div>
      <div className="rm-row"><span className="rm-label">GEM EARNED</span><span className="rm-value">{gems}</span></div>
      {extraRows.map(([l, v]) => <div className="rm-row" key={l}><span className="rm-label">{l}</span><span className="rm-value">{v}</span></div>)}
    </div>
  );
}
