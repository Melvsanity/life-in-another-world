import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { DEFAULT_PLAYER_NAME } from '../../core/systems/helpers/playerGen';
import ModalShell from '../components/modal/ModalShell';
import './NameInputModal.css';

// One-time setup. Blank input falls back to the default name via setPlayerName.
export default function NameInputModal({ onConfirm }) {
  const [value, setValue] = useState('');
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const confirm = () => onConfirm(value);

  return (
    // Not portaled: it stays inside the boot frame.
    <ModalShell portal={false} labelledBy="nim-title" backdropClass="nim-overlay" panelClass="nim-modal">
      <div className="nim-eyebrow">FIRST TIME SETUP</div>
      <h2 className="nim-title" id="nim-title">Choose a profile name</h2>
      <p className="nim-sub">This name is for your profile and save data. Every run gives you a new host with its own random name and stats.</p>
      <input className="nim-input" type="text" aria-label="Profile name" maxLength={20} data-autofocus placeholder={DEFAULT_PLAYER_NAME} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && confirm()} />
      <motion.button className="nim-confirm" whileHover={animationsOn ? { scale: 1.02 } : undefined} whileTap={animationsOn ? { scale: 0.97 } : undefined} onClick={confirm}>CONFIRM</motion.button>
      <div className="nim-hint">Leave it blank to be called “{DEFAULT_PLAYER_NAME}”.</div>
    </ModalShell>
  );
}
