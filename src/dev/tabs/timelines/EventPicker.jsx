// src/dev/tabs/timelines/EventPicker.jsx
// Centered "Choose an Event" panel: search, Random / Tale / Arc tabs, list.
// Picking a row calls onSelect(item) and closes the picker. It does nothing
// else: showing the event is the SHOW NOW button's job (see TimelineTab).
import { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';

const TABS = [
  ['random', 'Random'],
  ['tale', 'Tale'],
  ['arc', 'Arc'],
];

export default function EventPicker({ catalog, selectedKey, onSelect, onClose }) {
  // Open on the tab of the current selection, if there is one.
  const [tab, setTab] = useState(() => catalog.all.find((e) => e.key === selectedKey)?.category ?? 'random');
  const [query, setQuery] = useState('');

  // Escape closes only the picker, not the Dev panel underneath (capture phase
  // runs before the Dev panel's own key handler, and stops it).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    const f = (list) => (q ? list.filter((e) => e.label.toLowerCase().includes(q) || e.key.toLowerCase().includes(q)) : list);
    return { random: f(catalog.random), tale: f(catalog.tale), arc: f(catalog.arc) };
  }, [catalog, q]);

  const list = filtered[tab];

  const choose = (item) => {
    onSelect(item);
    onClose();
  };

  return createPortal(
    <div className="dev-layer" onClick={onClose}>
      <div
        className="dev-picker"
        role="dialog"
        aria-modal="true"
        aria-label="Choose an Event"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dev-picker-head">
          <span className="dev-picker-title">Choose an Event</span>
          <button className="dev-close" aria-label="Close picker" onClick={onClose}>
            <i className="ti ti-x" aria-hidden="true" />
          </button>
        </div>

        <div className="dev-picker-search">
          <i className="ti ti-search" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery('')}>
              <i className="ti ti-x" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="dev-picker-tabs">
          {TABS.map(([id, label]) => (
            <button key={id} className={`dev-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {label}
              <span className="dev-picker-count">{filtered[id].length}</span>
            </button>
          ))}
        </div>

        <div className="dev-picker-list">
          {list.length === 0 ? (
            <div className="dev-empty">{q ? 'No events match.' : 'No events in this category.'}</div>
          ) : (
            list.map((e) => (
              <button
                key={e.key}
                className={`dev-pick-row${selectedKey === e.key ? ' is-selected' : ''}`}
                onClick={() => choose(e)}
              >
                <span className="dev-pick-label">{e.label}</span>
                {selectedKey === e.key && <i className="ti ti-check" aria-hidden="true" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}