// src/ui/components/modal/RunStartModal.jsx
// Start Run as an in-world "System" window. Difficulty is persisted in the store.
import { useGameStore } from '../../../core/store/gameStore';
import { DEFAULT_PLAYER_NAME } from '../../../core/systems/helpers/playerGen';
import ModalShell from './ModalShell';
import './RunStartModal.css';

const DIFFICULTIES = [
  { id: 1, name: 'Easy', tag: 'Standard odds', effect: 'No Soul drain. Standard odds.' },
  { id: 2, name: 'Normal', tag: 'Score x1.5', effect: 'No Soul drain. Checks are 5% harder.' },
  { id: 3, name: 'Hard', tag: 'Score x2', effect: '1 Soul every 2 pages. Checks are 10% harder.' },
  { id: 4, name: 'Extreme', tag: 'Score x3', effect: '1 Soul per page. Checks are 15% harder.' },
  { id: 5, name: 'Impossible', tag: 'Score x4', effect: '2 Soul per page. Checks are 20% harder.' },
];

export default function RunStartModal({ onClose }) {
  const startRun = useGameStore((s) => s.startRun);
  const difficulty = useGameStore((s) => s.difficulty);
  const setDifficulty = useGameStore((s) => s.setDifficulty);
  const player_name = useGameStore((s) => s.player_name);
  const effect = DIFFICULTIES.find((d) => d.id === difficulty)?.effect;
  const unlocked = useGameStore((s) => s.unlocked_difficulty);
  const next = DIFFICULTIES.find((d) => d.id === unlocked + 1);

  return (
    <ModalShell onClose={onClose} labelledBy="sw-title" panelClass="sw-panel" closeClass="sw-close">
      <div className="sw-bar">SYSTEM</div>
      <div className="sw-body">
        <h2 className="sw-title" id="sw-title">Find a New Host</h2>
        <p className="sw-text">“Scanning for compatible lifeforms...”</p>

        <dl className="sw-info">
          <dt>Name</dt><dd>{player_name || DEFAULT_PLAYER_NAME}</dd>
          <dt>Species</dt><dd>Parasitic Slime</dd>
        </dl>

        <div className="sw-options" role="group" aria-label="Difficulty">
          {DIFFICULTIES.map((d) => {
            const locked = d.id > unlocked;
            return (
              <button key={d.id} className="sw-option" disabled={locked} aria-pressed={difficulty === d.id} onClick={() => setDifficulty(d.id)}>
                <span className="sw-cursor" aria-hidden="true">▶</span>
                <span className="sw-name">{d.name}</span>
                <span className="sw-tag">{locked ? '🔒 Locked' : d.tag}</span>
              </button>
            );
          })}
        </div>
        <p className="sw-text" aria-live="polite">{effect}</p>
        {next && <p className="sw-text">Finish a run on {DIFFICULTIES[unlocked - 1].name} to unlock {next.name}.</p>}

        <div className="sw-actions">
          <button className="sw-btn" onClick={onClose}>Cancel</button>
          <button className="sw-btn sw-btn--go" onClick={() => startRun()}>Initiate Search</button>
        </div>
      </div>
    </ModalShell>
  );
}