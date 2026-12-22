// src/ui/components/modal/RunStartModal.jsx
// Start Run: pick difficulty (I-III), then sign. Difficulty is persisted in the store.
import { useGameStore } from '../../../core/store/gameStore';
import { DEFAULT_PLAYER_NAME } from '../../../core/systems/helpers/playerGen';
import ModalShell from './ModalShell';

const NUMERALS = { 1: 'I', 2: 'II', 3: 'III' };
const COPY = {
  1: 'Easy. Standard odds on every check.',
  2: 'Normal. Every check is 5% harder. Score x1.5.',
  3: 'Hard. Every check is 10% harder. Score x2.',
};

export default function RunStartModal({ onClose }) {
  const startRun = useGameStore((s) => s.startRun);
  const difficulty = useGameStore((s) => s.difficulty);
  const setDifficulty = useGameStore((s) => s.setDifficulty);
  const player_name = useGameStore((s) => s.player_name);

  return (
    <ModalShell onClose={onClose} labelledBy="sr-title" panelClass="modal-panel sr-panel" closeClass="modal-close">
      <div className="sr-head">
        <div className="sr-form">NEW JOURNEY</div>
        <h2 className="sr-title" id="sr-title">Find a New Host</h2>
        <p className="sr-desc">
          “Scanning for compatible lifeforms...”
        </p>
      </div>
      <div className="sr-rule" />
      <div className="sr-label" id="sr-diff-label">DIFFICULTY</div>
      <div className="sr-numerals" role="group" aria-labelledby="sr-diff-label">
        {[1, 2, 3].map((d) => (
          <button key={d} className={`sr-numeral ${difficulty === d ? 'active' : ''}`} aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>
            {NUMERALS[d]}
          </button>
        ))}
      </div>
      <p className="sr-diff-desc">{COPY[difficulty]}</p>
      <div className="sr-signature">{player_name || DEFAULT_PLAYER_NAME}</div>
      <div className="sr-label">SPECIES: PARASITIC SLIME</div>
      <button className="sr-sign" onClick={() => startRun()}>INITIATE SEARCH</button>
    </ModalShell>
  );
}
