// Content notice (18+ stamp) with a press-and-hold confirm.
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { GAME_CONFIG } from '../../core/config/game_config';
import { getLegalDocs } from '../../core/config/legal_content';
import LegalReader from '../components/LegalReader';
import './Boot.css';

const HOLD_MS = 1200;
const ACCEPT_DELAY_MS = 350;
const AGE_LINE = 'You must be 18 or older to play. Your progress is saved on this device.';

export default function DisclaimerScreen({ onAccept }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const holdMs = animationsOn ? HOLD_MS : 0;
  const { title, minAge, contentWarning } = GAME_CONFIG.app;
  const notice = `${title} is a work of fiction. It contains ${contentWarning}.`;

  const [accepted, setAccepted] = useState(false);
  const [legal, setLegal] = useState(null);
  const docs = getLegalDocs(GAME_CONFIG.app);
  const fillRef = useRef(null);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const doneRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => () => { cancelAnimationFrame(rafRef.current); clearTimeout(timerRef.current); }, []);

  const complete = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setAccepted(true);
    timerRef.current = setTimeout(onAccept, animationsOn ? ACCEPT_DELAY_MS : 0);
  }, [onAccept, animationsOn]);

  const tick = useCallback((now) => {
    const p = holdMs <= 0 ? 1 : Math.min(1, (now - startRef.current) / holdMs);
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
    if (p >= 1) { complete(); return; }
    rafRef.current = requestAnimationFrame(tick);
  }, [holdMs, complete]);

  const start = useCallback(() => {
    if (doneRef.current || rafRef.current) return;
    if (fillRef.current) fillRef.current.style.transition = 'none';
    startRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const release = useCallback(() => {
    if (doneRef.current) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    if (fillRef.current) { fillRef.current.style.transition = 'transform 0.25s ease'; fillRef.current.style.transform = 'scaleX(0)'; }
  }, []);

  const isHoldKey = (e) => e.key === 'Enter' || e.key === ' ';
  const d = (n) => ({ '--d': `${n}s` });

  return (
    <div className={`disc-root${animationsOn ? '' : ' is-static'}`}>
      <div className="disc-content">
        <div className="disc-fade" style={d(0.1)}>
          <div className="disc-badge disc-badge--stamp"><div className="disc-stamp-num">{minAge}+</div><div className="disc-stamp-sub">MATURE</div></div>
        </div>
        <div className="disc-eyebrow disc-fade" style={d(0.3)}>BEFORE YOU BEGIN</div>
        <h2 className="disc-title disc-fade" style={d(0.4)}>Content notice</h2>
        <p className="disc-text disc-fade" style={d(0.7)}>{notice}</p>
        <p className="disc-text is-muted disc-fade" style={d(1.0)}>{AGE_LINE}</p>

        <div className="disc-confirm disc-fade" style={d(1.3)}>
          <p className="disc-terms">
            By continuing, you agree to the{' '}
            <button type="button" className="disc-link" onClick={() => setLegal('terms')}>Terms</button> and{' '}
            <button type="button" className="disc-link" onClick={() => setLegal('privacy')}>Privacy Policy</button>.
          </p>
          <p className="disc-hint">{animationsOn ? `Press and hold to confirm you are ${minAge} or older.` : `Tap to confirm you are ${minAge} or older.`}</p>
          <button
            type="button" className={`disc-hold${accepted ? ' is-done' : ''}`}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); start(); }}
            onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if (!isHoldKey(e)) return; e.preventDefault(); if (!e.repeat) start(); }}
            onKeyUp={(e) => { if (isHoldKey(e)) release(); }}
          >
            <i ref={fillRef} className="disc-hold-fill" />
            <span className="disc-hold-label">{accepted ? 'ACCEPTED' : animationsOn ? 'HOLD TO CONFIRM' : `I AM ${minAge} OR OLDER`}</span>
          </button>
        </div>
      </div>
      <AnimatePresence>{legal && <LegalReader key={legal} doc={docs[legal]} onClose={() => setLegal(null)} />}</AnimatePresence>
    </div>
  );
}
