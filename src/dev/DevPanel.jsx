// src/dev/DevPanel.jsx
// Dev tools as a centered panel over a dimmed overlay. Each tab receives
// `close`, which closes the whole panel.
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useRunSnapshot } from './adapter';
import CheatsTab from './tabs/CheatsTab';
import TimelineTab from './tabs/timelines/TimelineTab';
import FlagsTab from './tabs/flags/FlagsTab';
import ProgressTab from './tabs/ProgressTab';
import './DevPanel.css';

// The Sim tab (headless simulator) comes later: add its entry here.
const TABS = [
  { id: 'Cheats', icon: 'ti-adjustments', Component: CheatsTab, needsRun: true },
  { id: 'Timeline', icon: 'ti-timeline', Component: TimelineTab, needsRun: true },
  { id: 'Flags', icon: 'ti-flag', Component: FlagsTab, needsRun: true },
  { id: 'Progress', icon: 'ti-chart-bar', Component: ProgressTab, menuOnly: true },
];

export default function DevPanel() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(null);
  const run = useRunSnapshot();

  const tabs = TABS.filter((t) => (run.inRun ? !t.menuOnly : !t.needsRun));
  const active = tabs.find((t) => t.id === tab) ?? tabs[0];
  const visible = run.screen !== 'title';

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  if (!visible) return null;

  return createPortal(
    <>
      <button className="dev-toggle" onClick={() => setOpen(true)}>
        <i className="ti ti-bug" aria-hidden="true" />
        DEV
      </button>

      {open && (
        <div className="dev-overlay" onClick={() => setOpen(false)}>
          <div className="dev-modal" role="dialog" aria-modal="true" aria-label="Dev tools" onClick={(e) => e.stopPropagation()}>
            <div className="dev-header">
              <i className="ti ti-bug dev-title-icon" aria-hidden="true" />
              <span className="dev-title">DEV</span>
              {run.inRun && <span className="dev-meta">P{run.page} · {run.gold}g · SOUL {run.soul}</span>}
              <button className="dev-close" aria-label="Close dev tools" onClick={() => setOpen(false)}>
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>

            <div className="dev-tabs">
              {tabs.map((t) => (
                <button key={t.id} className={`dev-tab ${active.id === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                  <i className={`ti ${t.icon}`} aria-hidden="true" />
                  {t.id}
                </button>
              ))}
            </div>

            <div className="dev-content"><active.Component close={() => setOpen(false)} /></div>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}