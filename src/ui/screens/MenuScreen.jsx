import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import BaseScreen from '../layouts/BaseScreen';
import MenuHeader from '../components/menu/MenuHeader';
import MenuNavBar from '../components/menu/MenuNavBar';
import MenuHomeContent from './MenuHomeContent';
import CodexScreen from './CodexScreen';
import AnthologyScreen from './AnthologyScreen';
import GalleryScreen from './GalleryScreen';
import LeaderboardScreen from './LeaderboardScreen';
import SettingsPanelBody from '../components/SettingsPanelBody';
import AboutScreen from './AboutScreen';
import './MenuScreen.css';

// Owns one BaseScreen; the active panel swaps in the content slot.
export default function MenuScreen() {
  const [panel, setPanel] = useState('home');
  const [showAbout, setShowAbout] = useState(false);
  const openerRef = useRef(null);

  const select = (id) => setPanel((prev) => (prev === id ? 'home' : id));
  const openAbout = () => { openerRef.current = document.activeElement; setShowAbout(true); };
  const closeAbout = () => { setShowAbout(false); requestAnimationFrame(() => openerRef.current?.focus?.()); };

  return (
    <>
      <BaseScreen header={<MenuHeader panel={panel} />} footer={<MenuNavBar activePanel={panel} onSelect={select} />}>
        {panel === 'home' && <MenuHomeContent />}
        {panel === 'settings' && <SettingsPanelBody onOpenAbout={openAbout} />}
        {panel === 'codex' && <CodexScreen />}
        {panel === 'anthology' && <AnthologyScreen />}
        {panel === 'gallery' && <div className="menu-panel"><GalleryScreen /></div>}
        {panel === 'leaderboard' && <LeaderboardScreen />}
      </BaseScreen>
      {showAbout && createPortal(<div className="menu-about-layer"><AboutScreen onBack={closeAbout} /></div>, document.body)}
    </>
  );
}
