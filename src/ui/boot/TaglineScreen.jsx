// src/ui/boot/TaglineScreen.jsx
// One-time tagline shown after the name step. Fade in, hold, fade out, then onDone().
// Tap anywhere to skip. Persisting "seen" is the caller's job (BootGate -> markIntroSeen).
import { useCallback, useEffect, useRef } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import './TaglineScreen.css';

// TODO: move into game_config.js (GAME_CONFIG.loading).
const TAGLINE = '"You were reborn as a mutation that was never meant to exist."';
const TIMING = { in: 2400, hold: 1600, out: 1600, gap: 500 }; // ms
const STATIC_MS = 1800; // animations off / reduced motion: show briefly, no fades

export default function TaglineScreen({ onDone }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const animatedRef = useRef(animationsOn && !reduced);
  const animated = animatedRef.current;

  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const finishedRef = useRef(false);
  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    doneRef.current?.();
  }, []);

  useEffect(() => {
    const total = animated ? TIMING.in + TIMING.hold + TIMING.out + TIMING.gap : STATIC_MS;
    const timer = setTimeout(finish, total);
    return () => clearTimeout(timer);
  }, [animated, finish]);

  const vars = {
    '--tg-in': `${TIMING.in}ms`,
    '--tg-out': `${TIMING.out}ms`,
    '--tg-out-delay': `${TIMING.in + TIMING.hold}ms`,
  };

  return (
    <div className={`tg-root${animated ? '' : ' is-static'}`} style={vars} onClick={finish}>
      <p className="tg-tagline">{TAGLINE}</p>
    </div>
  );
}