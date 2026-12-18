// src/ui/boot/BootLoadingScreen.jsx
// Launch loading screen, shown on every app start. Poster (PNG from public/assets) fades in,
// then a loading bar + percentage appear under it and fill; then onDone().
// (The loading screen after "Initiate Search" is ui/components/RunLoadingScreen.jsx.)
import { useEffect, useRef, useState } from 'react';
import './BootLoadingScreen.css';

const LOADING_TEXT = 'Initializing World...';
const POSTER_SRC = `${import.meta.env.BASE_URL}assets/loading_poster.png`;
const POSTER_ALT =
  'Adventurer Guild monster record: Parasitic Slime. Classification: Rare Mutation. An unusual rare slime variant capable of assimilating living organisms, absorbing their memories and abilities, and inhabiting their bodies. Threat level: Unknown. Guild recommendation: Avoid Contact.';

// All times in ms.
const TIMING = {
  barAppear: 1800, // poster fades in (1.2s), then the bar block follows
  barStartPad: 600, // bar block fade-in finishes before filling starts
  endHold: 500, // full bar rests before leaving
  leave: 700, // fade to black, then onDone
  posterLoadTimeout: 3000, // if the PNG hasn't loaded by now, continue without it
};
// Used only for the OS "reduce motion" preference: no fades, short and static.
const TIMING_STATIC = { hold: 1500, leave: 300 };

// Randomized fill: the bar jumps in bursts and stalls. Each run rolls its own pattern,
// then it is scaled to a total in [minMs, maxMs]. Shortened because this plays every launch.
const LOAD = {
  segments: 24, // must match the 24 chunks drawn in BootLoadingScreen.css (.ls-bar::after)
  minMs: 3000,
  maxMs: 5000,
  jump: [1, 3], // segments gained per tick (inclusive)
  tickMs: [60, 420], // normal pause between ticks
  stallChance: 0.16, // chance a tick is followed by a long stall
  stallMs: [600, 1400],
  maxPauseMs: 1200, // hard cap on any single pause so it never looks frozen
};

const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));

// Returns { steps: [{ delay, to }], total }. `delay` is the wait before reaching `to` segments.
function rollLoadPlan() {
  const steps = [];
  let filled = 0;
  while (filled < LOAD.segments) {
    const remaining = LOAD.segments - filled;
    const to = filled + Math.min(remaining, randInt(LOAD.jump[0], LOAD.jump[1]));
    const stalled = Math.random() < LOAD.stallChance;
    steps.push({ delay: stalled ? rand(...LOAD.stallMs) : rand(...LOAD.tickMs), to });
    filled = to;
  }
  // Scale the whole pattern to a random total inside the allowed window, capping any single
  // pause (a few passes so the clamped time is redistributed).
  const target = rand(LOAD.minMs, LOAD.maxMs);
  for (let pass = 0; pass < 4; pass++) {
    const raw = steps.reduce((sum, s) => sum + s.delay, 0);
    steps.forEach((s) => { s.delay = Math.min(LOAD.maxPauseMs, s.delay * (target / raw)); });
  }
  steps.forEach((s) => { s.delay = Math.round(s.delay); });
  return { steps, total: steps.reduce((sum, s) => sum + s.delay, 0) };
}

export default function BootLoadingScreen({ onDone }) {
  // Loading always plays. Only the OS-level "reduce motion" preference makes it static.
  const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const animatedRef = useRef(!reduced);
  const animated = animatedRef.current;
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const planRef = useRef(null);
  if (!planRef.current) planRef.current = animated ? rollLoadPlan() : { steps: [], total: 0 };

  const [posterState, setPosterState] = useState('pending'); // 'pending' | 'ready' | 'failed'
  const [leaving, setLeaving] = useState(false);
  const [filled, setFilled] = useState(0); // segments filled, 0..LOAD.segments
  const segments = animated ? filled : LOAD.segments;
  const percent = Math.round((segments / LOAD.segments) * 100);
  const barAppear = animated ? TIMING.barAppear : 0;

  // Preload the PNG so it never pops in. The timeline below waits for the result.
  useEffect(() => {
    let settled = false;
    const settle = (state) => { if (!settled) { settled = true; setPosterState(state); } };
    const img = new Image();
    img.onload = () => settle('ready');
    img.onerror = () => settle('failed');
    img.src = POSTER_SRC;
    const timeout = setTimeout(() => settle('failed'), TIMING.posterLoadTimeout);
    return () => { settled = true; clearTimeout(timeout); img.onload = null; img.onerror = null; };
  }, []);

  // Timeline: starts once the poster is on screen.
  useEffect(() => {
    if (posterState === 'pending') return undefined;
    const plan = planRef.current;
    const fillStart = barAppear + TIMING.barStartPad;
    const total = animated ? fillStart + plan.total + TIMING.endHold : TIMING_STATIC.hold;
    const leaveMs = animated ? TIMING.leave : TIMING_STATIC.leave;

    const timers = [];
    let t = fillStart;
    plan.steps.forEach((s) => {
      t += s.delay;
      timers.push(setTimeout(() => setFilled(s.to), t));
    });
    timers.push(setTimeout(() => setLeaving(true), total));
    timers.push(setTimeout(() => doneRef.current?.(), total + leaveMs));
    return () => timers.forEach(clearTimeout);
  }, [posterState, animated, barAppear]);

  const vars = {
    '--ls-bar-delay': `${barAppear}ms`,
    '--ls-leave': `${animated ? TIMING.leave : TIMING_STATIC.leave}ms`,
  };

  return (
    <div className={`ls-root${animated ? '' : ' is-static'}${leaving ? ' is-leaving' : ''}`} style={vars}>
      {posterState !== 'pending' && (
        <div className="ls-stage">
          <div className="ls-stack">
            {posterState === 'ready' && (
              <div className="ls-poster-wrap">
                <img className="ls-poster-img" src={POSTER_SRC} alt={POSTER_ALT} draggable={false} />
              </div>
            )}

            <div className="ls-load">
              <div className="ls-bar" role="progressbar" aria-label="Loading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={LOADING_TEXT}>
                <div className="ls-bar-fill" style={{ transform: `scaleX(${segments / LOAD.segments})` }} />
              </div>
              <div className="ls-load-row">
                <p className="ls-load-text" role="status">{LOADING_TEXT}</p>
                <span className="ls-load-pct" aria-hidden="true">{percent}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}