// src/ui/screens/AboutScreen.jsx
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GAME_CONFIG } from '../../core/config/game_config';
import { getLegalDocs } from '../../core/config/legal_content';
import LegalReader from '../components/LegalReader';
import './AboutScreen.css';

export default function AboutScreen({ onBack }) {
  const app = GAME_CONFIG.app;
  const [legal, setLegal] = useState(null);
  const backRef = useRef(null);
  const docs = getLegalDocs(app) ?? {};
  const [titleA, titleB] = app.titleLines ?? [app.title, ''];
  const credits = app.credits ?? [];
  const legalLinks = [
    { id: 'terms', label: 'Terms & conditions' },
    { id: 'privacy', label: 'Privacy policy' },
  ].filter((l) => docs[l.id]);

  useEffect(() => { backRef.current?.focus(); }, []);
  const onKeyDown = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onBack(); } };

  return (
    <div className="about-screen" tabIndex={-1} onKeyDown={onKeyDown}>
      <div className="about-page">
        <header className="about-top">
          <button ref={backRef} className="about-back" onClick={onBack} aria-label="Back">
            <i className="ti ti-chevron-left" aria-hidden="true" />
          </button>
          <h1 className="about-top-title">ABOUT</h1>
        </header>

        <div className="about-body">
          <div className="about-hero">
            {app.eyebrow && <div className="about-eyebrow">{app.eyebrow}</div>}
            <h2 className="about-name">{titleA} {titleB && <em>{titleB}</em>}</h2>
            {app.tagline && <p className="about-tagline">{app.tagline}</p>}
            {app.version && <span className="about-version">{app.version}</span>}
          </div>

          {app.description && (
            <>
              <h3 className="about-sec">THE STORY</h3>
              <div className="about-card"><p>{app.description}</p></div>
            </>
          )}

          <h3 className="about-sec">DETAILS</h3>
          <div className="about-list">
            {app.genre && <div className="about-row"><span className="about-row-l">Genre</span><span className="about-row-v">{app.genre}</span></div>}
            {app.version && <div className="about-row"><span className="about-row-l">Build</span><span className="about-row-v">{app.version}</span></div>}
            {app.minAge != null && <div className="about-row"><span className="about-row-l">Age</span><span className="about-row-v">{app.minAge}+</span></div>}
          </div>

          {credits.length > 0 && (
            <>
              <h3 className="about-sec">CREDITS</h3>
              <div className="about-list">
                {credits.map((c) => (
                  <div className="about-row" key={c.role}>
                    <span className="about-row-l"><small>{c.role}</small>{c.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {legalLinks.length > 0 && (
            <>
              <h3 className="about-sec">LEGAL</h3>
              <div className="about-list">
                {legalLinks.map((l) => (
                  <button key={l.id} className="about-row about-row--btn" onClick={() => setLegal(l.id)}>
                    <span className="about-row-l">{l.label}</span>
                    <i className="ti ti-chevron-right about-chev" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </>
          )}

          <p className="about-foot">{app.title}{app.version ? ` · ${app.version}` : ''}</p>
        </div>
      </div>

      <AnimatePresence>
        {legal && docs[legal] && <LegalReader key={legal} doc={docs[legal]} onClose={() => setLegal(null)} />}
      </AnimatePresence>
    </div>
  );
}