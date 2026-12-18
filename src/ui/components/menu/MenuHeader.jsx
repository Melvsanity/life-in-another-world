import { useGameStore } from '../../../core/store/gameStore';
import { GAME_CONFIG } from '../../../core/config/game_config';

const TITLES = { settings: 'SETTINGS', codex: 'CODEX', anthology: 'ANTHOLOGY', gallery: 'GALLERY', leaderboard: 'LEADERBOARD' };

// Home shows the two-line wordmark; other panels show their own name. Right slot: GEM balance.
export default function MenuHeader({ panel }) {
  const gems = useGameStore((s) => s.gems);
  const [line1, line2] = GAME_CONFIG.app.titleLines;
  return (
    <>
      {panel === 'home' ? (
        <span className="menu-wordmark">
          <span className="menu-wordmark-top">{line1.toUpperCase()}</span>
          <span className="menu-wordmark-main">{line2}</span>
        </span>
      ) : (
        <div className="menu-header-title">{TITLES[panel]}</div>
      )}
      <div className="menu-currency" title="GEM">
        <i className="ti ti-diamond menu-currency-icon" aria-hidden="true" />
        <span className="menu-currency-value">{gems.toLocaleString()}</span>
      </div>
    </>
  );
}
