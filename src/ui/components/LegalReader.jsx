// src/ui/components/LegalReader.jsx
// STUB reader (real one deferred). Uses the .about-reader styles from AboutScreen.css.
// Sections may be { id, heading, text } (legal_content.js) or the older { h, p }.
import { useEffect } from 'react';

export default function LegalReader({ doc, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    <div className="about-reader">
      <header className="about-top">
        <button className="about-back" onClick={onClose} aria-label="Back">
          <i className="ti ti-chevron-left" aria-hidden="true" />
        </button>
        <h1 className="about-top-title">{doc.title}</h1>
      </header>
      <div className="about-reader-body">
        {doc.sections.map((s, i) => (
          <div key={s.id ?? i}>
            <h3 className="about-reader-h">{s.heading ?? s.h}</h3>
            <p className="about-reader-p">{s.text ?? s.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}