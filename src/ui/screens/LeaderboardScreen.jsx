import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { getTopLeaderboardEntries } from '../../core/systems/queries/leaderboardQueries';
import { getResultLabel } from '../../core/systems/queries/endingQueries';
import { staggerGrid, gridItem } from '../components/motionVariants';
import { useVariants } from '../../hooks/useVariants';
import './LeaderboardScreen.css';

const TOP_LIMIT = 10;
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString() : '');

export default function LeaderboardScreen() {
  const leaderboard = useGameStore((s) => s.leaderboard);
  const player_name = useGameStore((s) => s.player_name);
  const grid = useVariants(staggerGrid);
  const item = useVariants(gridItem);

  const sorted = getTopLeaderboardEntries(leaderboard, TOP_LIMIT);
  const total = leaderboard.length;
  const tag = total > TOP_LIMIT ? `TOP ${TOP_LIMIT} OF ${total}` : `${total} ${total === 1 ? 'RUN' : 'RUNS'}`;

  return (
    <>
      <div className="lb-hero-header">
        <h1 className="lb-main-title">HALL OF FAME</h1>
        <div className="lb-total-tag">{(player_name || 'TRAVELER').toUpperCase()} · {tag}</div>
      </div>
      <div className="lb-content">
        {sorted.length === 0 ? (
          <div className="lb-empty">
            <i className="ti ti-trophy lb-empty-icon" aria-hidden="true" />
            <div className="lb-empty-text">NO RUNS RECORDED</div>
            <div className="lb-empty-sub">Finish a run to claim your spot.</div>
          </div>
        ) : (
          <motion.div className="lb-list" variants={grid} initial="initial" animate="animate">
            {sorted.map((e, i) => {
              const rank = i + 1;
              const d = Number(e.difficulty) || 1;
              return (
                <motion.div key={e.id || i} variants={item} className={`lb-row ${rank <= 3 ? `lb-row--rank-${rank}` : ''}`.trim()}>
                  <div className="lb-rank-badge">{rank}</div>
                  <div className="lb-info-col">
                    <div className="lb-bg-title">{getResultLabel(e)}</div>
                    <div className="lb-result-badge">{e.host_name ? `${e.host_name} · ` : ''}Page {e.page_reached} · {fmtDate(e.date)}</div>
                  </div>
                  <div className="lb-score-col">
                    <div className="lb-score">{(e.score ?? 0).toLocaleString()}</div>
                    <div className={`lb-diff-chip ${d >= 2 ? `lb-diff-chip--d${d}` : ''}`.trim()} title={`Difficulty ${ROMAN[d]}`}>{ROMAN[d]}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </>
  );
}
