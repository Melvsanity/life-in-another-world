// src/App.jsx
import { useEffect } from 'react';
import { useGameStore } from './core/store/gameStore';
import BootGate from './ui/boot/BootGate';
import TitleScreen from './ui/screens/TitleScreen';
import MenuScreen from './ui/screens/MenuScreen';
import GameBase from './ui/layouts/GameBase';
import './App.css';

// Screens: 'title' | 'menu' | 'game'. Menu panels live inside MenuScreen's BaseScreen; GameBase is the run layout.
export default function App() {
  const screen = useGameStore((s) => s.screen);
  const animationsEnabled = useGameStore((s) => s.animations_enabled);

  useEffect(() => {
    document.documentElement.dataset.animations = animationsEnabled ? 'on' : 'off';
  }, [animationsEnabled]);

  return (
    <div className="app-root">
      <BootGate>
        {screen === 'title' && <TitleScreen />}
        {screen === 'menu' && <MenuScreen />}
        {screen === 'game' && <GameBase />}
      </BootGate>
    </div>
  );
}