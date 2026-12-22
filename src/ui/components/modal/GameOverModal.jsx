import { useGameStore } from '../../../core/store/gameStore';
import { FinalStats, ScoreBox } from './RunEndStats';
import ModalShell from './ModalShell';

export default function GameOverModal({ gameOver }) {
  const failure = useGameStore((s) => s.current_failure_epilogue);
  const exitRun = useGameStore((s) => s.exitRun);

  return (
    <ModalShell role="alertdialog" labelledBy="go-title" backdropClass="rm-backdrop" panelClass="rm-panel danger">
      <div className="rm-image-wrap"><div className="rm-image-fallback"><i className="ti ti-alert-triangle" aria-hidden="true" /></div></div>
      <div className="rm-badge-row"><span className="rm-badge">{gameOver.reason?.replace(/_/g, ' ').toUpperCase() ?? 'GAME OVER'}</span></div>
      <p className="rm-subtitle">PAGE {gameOver.page}</p>
      <h2 className="rm-title" id="go-title">{failure?.title ?? 'Game Over'}</h2>
      {failure?.text && <p className="rm-desc">{failure.text}</p>}
      <hr className="rm-divider" />
      <FinalStats />
      <ScoreBox />
      <button className="rm-btn danger" onClick={() => exitRun()}>RETURN TO MENU →</button>
    </ModalShell>
  );
}
