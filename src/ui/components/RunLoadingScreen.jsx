// src/ui/components/RunLoadingScreen.jsx
// Shown after "Initiate Search". Segmented bar, animated ellipsis, message + percent row, particles, built around
// finding a host. When the bar fills, the host name is revealed, then the screen fades out and finishLoading()
// schedules the first event (the chosen intro).
// (The launch loading screen is ui/boot/BootLoadingScreen.jsx.)
import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import './RunLoadingScreen.css';

const SEGMENTS = 16;
const FILL_MS = 2400;        // time for the bar to fill
const HOLD_MS = 1000;        // pause on "host found" before leaving
const LEAVE_MS = 550;        // fade-out
const MESSAGES = ['SCANNING LIFEFORMS', 'CROSSING THE RIFT', 'MATCHING SOUL ESSENCE', 'BONDING'];
// Inverse ease so the bar speeds up in the middle and settles at the ends.
const easeInv = (e) => (e < 0.5 ? Math.sqrt(e / 2) : 1 - Math.sqrt((1 - e) / 2));

const PARTICLES = [
  { x: 14, y: 22, s: 2, o: 0.5, d: 0 }, { x: 78, y: 18, s: 3, o: 0.35, d: -2 }, { x: 36, y: 34, s: 2, o: 0.6, d: -4 },
  { x: 62, y: 44, s: 2, o: 0.4, d: -1 }, { x: 22, y: 58, s: 3, o: 0.3, d: -3 }, { x: 86, y: 62, s: 2, o: 0.55, d: -5 },
  { x: 48, y: 72, s: 2, o: 0.4, d: -2.5 }, { x: 8, y: 78, s: 2, o: 0.45, d: -1.5 }, { x: 70, y: 80, s: 3, o: 0.3, d: -4.5 },
  { x: 54, y: 14, s: 2, o: 0.4, d: -3.5 },
];

export default function RunLoadingScreen() {
  const host = useGameStore((s) => s.host_name);
  const finishLoading = useGameStore((s) => s.finishLoading);
  // Loading always plays. Only the OS-level "reduce motion" preference makes the CSS static.
  const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [filled, setFilled] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const leaveRef = useRef(null);

  useEffect(() => {
    const timers = [];
    const leave = () => {
      setLeaving(true);
      leaveRef.current = setTimeout(finishLoading, LEAVE_MS);
    };
    for (let i = 0; i < SEGMENTS; i++) timers.push(setTimeout(() => setFilled(i + 1), easeInv((i + 1) / SEGMENTS) * FILL_MS));
    timers.push(setTimeout(leave, FILL_MS + HOLD_MS));
    return () => { timers.forEach(clearTimeout); clearTimeout(leaveRef.current); };
  }, [finishLoading]);

  const pct = Math.round((filled / SEGMENTS) * 100);
  const found = filled >= SEGMENTS;
  const msg = MESSAGES[Math.min(MESSAGES.length - 1, Math.floor((filled / SEGMENTS) * MESSAGES.length))];

  return (
    <div className={`ld-root${leaving ? ' is-leaving' : ''}${reduced ? ' is-static' : ''}`}>
      <div className="ld-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <i key={i} className="ld-pt" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, opacity: p.o, animationDelay: `${p.d}s` }} />
        ))}
      </div>
      <div className="ld-vig" />

      <div className="ld-stage">
        <div className="ld-label">
          SEARCHING FOR A HOST<span className="ld-ellipsis" aria-hidden="true">...</span>
        </div>

        <div className="ld-seg" role="progressbar" aria-label="Searching for a host" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          {Array.from({ length: SEGMENTS }, (_, i) => <i key={i} className={i < filled ? 'is-on' : ''} />)}
        </div>

        <div className="ld-meta" aria-hidden="true">
          <span>{found ? 'HOST FOUND' : msg}</span>
          <span className="ld-pct">{pct}%</span>
        </div>

        <div className={`ld-host${found ? ' is-shown' : ''}`} aria-live="polite">
          <span className="ld-host-tag">YOUR HOST</span>
          <span className="ld-host-name">{host}</span>
        </div>
      </div>
    </div>
  );
}