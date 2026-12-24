// src/ui/components/RunLoadingScreen.jsx
// Shown after "Initiate Search", as a "System" window. A segmented bar fills, the host name is revealed,
// then the screen fades out and finishLoading() schedules the first event (the chosen intro).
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

export default function RunLoadingScreen() {
  const host = useGameStore((s) => s.host_name);
  const finishLoading = useGameStore((s) => s.finishLoading);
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
    <div className={`ld-root${leaving ? ' is-leaving' : ''}`}>
      <div className="ld-window">
        <div className="ld-bar-title">SYSTEM</div>
        <div className="ld-body">
          <div className="ld-label">SEARCHING FOR A HOST</div>
          <div className="ld-pct" aria-hidden="true">{pct}%</div>
          <div className="ld-seg" role="progressbar" aria-label="Searching for a host" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            {Array.from({ length: SEGMENTS }, (_, i) => <i key={i} className={i < filled ? 'is-on' : ''} />)}
          </div>
          <div className="ld-msg" aria-hidden="true">{found ? 'COMPLETE' : msg}</div>
          <div className={`ld-host${found ? ' is-shown' : ''}`} aria-live="polite">
            {found && (
              <>
                <span className="ld-host-tag">HOST FOUND</span>
                <span className="ld-host-name">{host}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}