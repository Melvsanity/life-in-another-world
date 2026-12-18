// src/dev/tabs/flags/FlagsTab.jsx
// Flags found by scanning the active campaign's content (see flagCatalog.js),
// plus any custom flags currently set. Tap a row to turn a flag on or off.
import { useMemo, useState } from 'react';
import { useFlags, useActiveCampaign, devActions as act } from '../../adapter';
import { scanCampaign, customFlag, usedCount, SOURCES } from './flagCatalog';
import { Section } from '../../ui';

const CHIPS = ['all', ...SOURCES, 'none', 'custom']; // filter by where a flag is set
const CHIP_LABEL = { none: 'NEVER SET' };
const SHOW = [['all', 'ALL'], ['set', 'SET'], ['unset', 'UNSET']];
const LIMIT = 150;

function metaLine(f) {
  const parts = [];
  if (f.custom) parts.push('custom');
  else if (f.setBy.length === 0) parts.push('never set');
  else parts.push(`set by ${f.setBy[0]}${f.setBy.length > 1 ? ` +${f.setBy.length - 1}` : ''}`);
  if (!f.custom) parts.push(usedCount(f) ? `used by ${usedCount(f)}` : 'unused');
  return parts.join(' · ');
}

export default function FlagsTab() {
  const flags = useFlags();
  const campaign = useActiveCampaign();
  const catalog = useMemo(() => scanCampaign(campaign), [campaign]);

  const [query, setQuery] = useState('');
  const [source, setSource] = useState('all');
  const [show, setShow] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const setNames = useMemo(() => new Set(flags), [flags]);

  // Everything the content mentions, plus any set flag the content doesn't know.
  const items = useMemo(() => {
    const known = new Set(catalog.map((f) => f.name));
    return [...catalog, ...flags.filter((n) => !known.has(n)).map(customFlag)];
  }, [catalog, flags]);

  const counts = useMemo(() => {
    const c = Object.fromEntries(CHIPS.map((p) => [p, 0]));
    items.forEach((f) => {
      c.all += 1;
      c[f.source] += 1;
    });
    return c;
  }, [items]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      items
        .filter((f) => source === 'all' || f.source === source)
        .filter((f) => show === 'all' || (show === 'set') === setNames.has(f.name))
        .filter((f) => !q || f.name.toLowerCase().includes(q))
        .sort((a, b) => Number(setNames.has(b.name)) - Number(setNames.has(a.name)) || a.name.localeCompare(b.name)),
    [items, source, show, q, setNames]
  );

  const toggle = (name) => (setNames.has(name) ? act.removeFlag(name) : act.addFlag(name));

  const addCustom = () => {
    const name = draft.trim();
    if (!name) return;
    act.addFlag(name);
    setDraft('');
  };

  const shown = visible.slice(0, LIMIT);

  return (
    <>
      <div className="dev-scope">
        <i className="ti ti-stack-2" aria-hidden="true" />
        Scanning: <b>{campaign?.title ?? 'current run'}</b>
      </div>

      <div className="dev-line" style={{ marginBottom: 8 }}>
        <div className="dev-search">
          <i className="ti ti-search" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search flags"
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
        <button
          className={`dev-icon-btn${addOpen ? ' is-on' : ''}`}
          aria-label="Add a custom flag"
          aria-expanded={addOpen}
          onClick={() => setAddOpen((o) => !o)}
        >
          <i className="ti ti-plus" aria-hidden="true" />
        </button>
      </div>

      {addOpen && (
        <div className="dev-line" style={{ marginBottom: 8 }}>
          <input
            className="dev-inp"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            placeholder="custom flag name"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          <button className="dev-btn dev-btn--primary" disabled={!draft.trim()} onClick={addCustom}>ADD</button>
        </div>
      )}

      <div className="dev-pchips">
        {CHIPS.map((p) => (
          <button key={p} className={`dev-pchip${source === p ? ' active' : ''}`} onClick={() => setSource(p)}>
            {CHIP_LABEL[p] ?? p.toUpperCase()} {counts[p]}
          </button>
        ))}
      </div>

      <div className="dev-seg" role="group" aria-label="Show flags" style={{ marginBottom: 10 }}>
        {SHOW.map(([id, label]) => (
          <button key={id} className={show === id ? 'active' : ''} aria-pressed={show === id} onClick={() => setShow(id)}>
            {id === 'set' ? `SET (${flags.length})` : label}
          </button>
        ))}
      </div>

      <Section
        title={`FLAGS (${visible.length})`}
        info="Found by scanning your content and grouped by where the flag is set (random event, tale, arc or phase). Tap a row to turn a flag on or off. 'never set' means something requires or excludes it but nothing sets it."
      >
        {shown.length === 0 ? (
          <div className="dev-empty">{items.length === 0 ? 'No flags found in this story.' : 'No flags match.'}</div>
        ) : (
          <div className="dev-flag-list">
            {shown.map((f) => {
              const on = setNames.has(f.name);
              const bad = !f.custom && f.setBy.length === 0;
              return (
                <button key={f.name} className="dev-flag-row" role="switch" aria-checked={on} onClick={() => toggle(f.name)}>
                  <span className={`dev-switch${on ? ' on' : ''}`} aria-hidden="true" />
                  <span className="dev-flag-text">
                    <span className="dev-flag-name">{f.name}</span>
                    <small className={bad ? 'is-bad' : ''}>{metaLine(f)}</small>
                  </span>
                  <span className={`dev-badge${f.source === 'none' ? ' is-warn' : ''}`}>{f.source === 'none' ? 'NEVER SET' : f.source.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        )}
        {visible.length > LIMIT && <div className="dev-empty">Showing {LIMIT} of {visible.length}. Search to narrow it down.</div>}
      </Section>
    </>
  );
}