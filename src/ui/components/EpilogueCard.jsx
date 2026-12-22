// src/ui/components/EpilogueCard.jsx
// The Epilogue, then each Sub-Epilogue, shown in the event card area. The last one opens Run Results.
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../core/store/gameStore';
import { buildVars, interpolateText } from '../../core/systems/helpers/textHelpers';
import { useTypewriter } from '../../hooks/useTypewriter';
import { SegmentImage, SegmentText, TEXT_SPEED_MS } from './EventCard';
import RunResultsModal from './modal/RunResultsModal';
import './EventCard.css';

const FALLBACK_IMAGE = '/assets/BannerFallback.png';

export default function EpilogueCard() {
  const epilogue = useGameStore((s) => s.current_epilogue);
  const subs = useGameStore((s) => s.current_sub_epilogues);
  const current_page = useGameStore((s) => s.current_page);
  const text_speed = useGameStore((s) => s.text_speed);
  const font_size = useGameStore((s) => s.font_size);
  const animations_enabled = useGameStore((s) => s.animations_enabled);

  const [vars] = useState(() => buildVars(useGameStore.getState())); // {host_name} etc. in text
  const [index, setIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const scrollRef = useRef(null);
  const endRef = useRef(null);

  const pages = [epilogue, ...subs];
  const page = pages[index];
  const isLast = index === pages.length - 1;
  const text = interpolateText(page?.text ?? '', vars);
  const speed = animations_enabled ? (TEXT_SPEED_MS[text_speed] ?? 18) : 0;
  const { count, done, skip } = useTypewriter(text, speed, `epilogue|${index}`);

  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); }, [index]);

  // Follow the typing, then reveal the button. With instant text, stay at the top.
  useEffect(() => {
    if (speed === 0) return;
    const box = scrollRef.current;
    const target = done ? endRef.current : box?.querySelector('.tw-hidden');
    const rect = target?.getClientRects()[0];
    if (!box || !rect) return;
    const overflow = rect.bottom + 16 - box.getBoundingClientRect().bottom;
    if (overflow > 0) box.scrollTop += overflow;
  }, [count, done, speed]);

  return (
    <>
      <div className="narration-area" ref={scrollRef} style={{ '--event-font-size': `${font_size ?? 12}px` }} onClick={!done ? skip : undefined}>
        <SegmentImage key={index} src={page?.image ?? FALLBACK_IMAGE} />
        <div className="epilogue-label">{index === 0 ? 'EPILOGUE' : `SUB-EPILOGUE ${index} OF ${subs.length}`}</div>
        <div className="event-title">
          <span className="event-title-bracket" aria-hidden="true">&lt;</span>
          <span className="event-title-text">{page?.title ?? 'The Run Ends'}</span>
          <span className="event-title-bracket" aria-hidden="true">&gt;</span>
        </div>
        <div className="event-segment"><SegmentText text={text} visible={count} /></div>
                <div className="page-counter">—————— {current_page + index} ——————</div>

        {done && (
          <div className="continue-preview">
            <div className="continue-btn-wrap">
              <button className="continue-btn" onClick={() => (isLast ? setShowResults(true) : setIndex((i) => i + 1))}>
                {isLast ? 'RUN RESULTS →' : 'CONTINUE →'}
              </button>
            </div>
            {!isLast && <button className="epilogue-skip" onClick={() => setShowResults(true)}>SKIP TO RESULTS</button>}
          </div>
        )}
        <div ref={endRef} />
      </div>
      <AnimatePresence>{showResults && <RunResultsModal key="results" />}</AnimatePresence>
    </>
  );
}