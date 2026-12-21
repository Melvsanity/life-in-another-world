// src/ui/screens/MenuHomeContent.jsx
import { useState } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import { GAME_CONFIG } from '../../core/config/game_config';
import RunStartModal from '../components/modal/RunStartModal';

// Home panel. The profile card/page is deferred; this is a small stand-in.
export default function MenuHomeContent() {
  const [open, setOpen] = useState(false);
  const player_name = useGameStore((s) => s.player_name);
  const lifetime = useGameStore((s) => s.lifetime);
  const runs = useGameStore((s) => s.playthroughs_completed);

  return (
    <div className="menu-content">
      <div className="home-card">
        <div className="home-card-name">{player_name}</div>
        <div className="home-card-tag">{GAME_CONFIG.app.tagline}</div>
        <div className="home-stats">
          <div className="home-stat"><b>{runs}</b><span>RUNS</span></div>
          <div className="home-stat"><b>{(lifetime?.best_score ?? 0).toLocaleString()}</b><span>BEST SCORE</span></div>
          <div className="home-stat"><b>{(lifetime?.best_gold ?? 0).toLocaleString()}</b><span>BEST GOLD</span></div>
        </div>
      </div>

      <div className="menu-spacer" />
      <button className="menu-start-btn" onClick={() => setOpen(true)}>START RUN</button>
      {open && <RunStartModal onClose={() => setOpen(false)} />}
    </div>
  );
}
