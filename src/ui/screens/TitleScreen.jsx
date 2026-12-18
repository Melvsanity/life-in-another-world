import { useState } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import { GAME_CONFIG } from '../../core/config/game_config';
import AboutScreen from './AboutScreen';
import './TitleScreen.css';

export default function TitleScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const playerName = useGameStore((s) => s.player_name);
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const hasPlayed = useGameStore((s) => (s.playthroughs_completed ?? 0) > 0 || (s.leaderboard?.length ?? 0) > 0);
  const [showAbout, setShowAbout] = useState(false);
  const { titleLines, eyebrow, tagline, version } = GAME_CONFIG.app;

  if (showAbout) return <AboutScreen onBack={() => setShowAbout(false)} />;

  return (
    <div className={`title-screen${animationsOn ? '' : ' is-static'}`}>
      <div className="title-bg-grid" />
      <div className="title-frame" aria-hidden="true">
        <i className="title-corner title-corner--tl" /><i className="title-corner title-corner--tr" />
        <i className="title-corner title-corner--bl" /><i className="title-corner title-corner--br" />
        <span className="title-frame-label">{version.toUpperCase()}</span>
      </div>

      <div className="title-content">
        <div className="title-eyebrow">{eyebrow}</div>
        <h1 className="title-main">
          <span className="title-line-1">{titleLines[0]}</span>
          <span className="title-line-2">{titleLines[1]}</span>
        </h1>
        <div className="title-divider" />
        <p className="title-tagline">{tagline}</p>
        <p className="title-welcome">{hasPlayed ? 'Welcome back, ' : 'Welcome, '}<span>{playerName}</span></p>
      </div>

      <div className="title-bottom">
        <div className={`title-prompt${animationsOn ? ' is-blink' : ''}`}>TAP TO ENTER</div>
      </div>
      <button type="button" className="title-tap" aria-label="Enter the game" onClick={() => setScreen('menu')} />
      <div className="title-icons">
        <button type="button" className="title-icon-btn" aria-label="About" onClick={() => setShowAbout(true)}>
          <i className="ti ti-info-circle" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
