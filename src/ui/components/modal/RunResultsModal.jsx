// src/ui/components/modal/RunResultsModal.jsx
// Points and run statistics, opened from the last page of the post-run flow.
import { useGameStore } from '../../../core/store/gameStore';
import { FinalStats, ScoreBox } from './RunEndStats';
import ModalShell from './ModalShell';

export default function RunResultsModal() {
  const subs = useGameStore((s) => s.current_sub_epilogues);
  const exitRun = useGameStore((s) => s.exitRun);

  return (
    <ModalShell labelledBy="rr-title" backdropClass="rm-backdrop" panelClass="rm-panel">
      <div className="rm-image-wrap"><div className="rm-image-fallback"><i className="ti ti-trophy" aria-hidden="true" /></div></div>
      <p className="rm-eyebrow">RUN COMPLETE</p>
      <h2 className="rm-title" id="rr-title">Run Results</h2>
      <hr className="rm-divider" />
      <FinalStats />
      <ScoreBox extraRows={[['SUB-EPILOGUES UNLOCKED', subs.length]]} />
      <button className="rm-btn" onClick={() => exitRun()}>RETURN TO MENU →</button>
    </ModalShell>
  );
}
