// src/dev/tabs/timelines/TimelineTab.jsx
// `close` is passed down by DevPanel and closes the whole Dev panel.
// The event picker and the fire dialog close themselves separately.
import { useState, useMemo } from 'react';
import { useJumpInfo, useRunPhases, devActions as act } from '../../adapter';
import { getEventCatalog } from './eventCatalog';
import EventPicker from './EventPicker';
import FireDialog from './FireDialog';
import { Section, StateRow } from '../../ui';

export default function TimelineTab({ close }) {
  const info = useJumpInfo();
  const phases = useRunPhases(); // changes per run (rolled pages), so the catalog follows it
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const catalog = useMemo(() => getEventCatalog(), [phases]);
  const [target, setTarget] = useState(info.page);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState(null);
  const [fire, setFire] = useState(null); // timeline entry waiting for confirmation

  const selected = catalog.all.find((e) => e.key === selectedKey) ?? null;

  const goToPage = () => {
    if (info.busy) return;
    act.jumpToPage(target);
    close?.();
  };

  const showNow = () => {
    if (!selected || info.busy) return;
    act.forceEvent(selected);
    close?.();
  };

  const fireNow = () => {
    if (!fire || info.busy) return;
    act.firePhase(fire.item);
    setFire(null);
    close?.();
  };

  return (
    <>
      <StateRow
        items={[
          ['PAGE', `${info.page}/${info.totalPages}`],
          ['ARC', info.activeArc ?? '—'],
          ['STREAK', `R${info.pacing.consecutive_random_events}·T${info.pacing.consecutive_tales}`],
          ['SOUL', info.soulWarning ? 'WARN' : 'ok'],
        ]}
      />

      {info.atPhase && (
        <div className="dev-lock">
          <i className="ti ti-lock" aria-hidden="true" />
          Locked while an intro, checkpoint or endpoint is on screen. Finish it to unlock jumping and events.
        </div>
      )}

      <Section
        title="TIMELINE"
        info="This run's phases at their rolled pages. Tap one to fire it now. It replaces the current event and closes Dev Mode. Hover a button to see its page range."
      >
        {catalog.timeline.length === 0 ? (
          <div className="dev-empty">No phases in this run.</div>
        ) : (
          <div className="dev-timeline">
            {catalog.timeline.map((t) => (
              <button
                key={t.key}
                className={`dev-tl-btn${t.page < info.page ? ' is-past' : ''}${t.page === info.page ? ' is-current' : ''}`}
                disabled={info.busy}
                aria-label={`Fire ${t.fullName}, page ${t.page}`}
                title={t.range ? `Range ${t.range}` : undefined}
                onClick={() => setFire(t)}
              >
                <span className="dev-tl-name">{t.name}</span>
                <span className="dev-tl-page">p{t.page}</span>
              </button>
            ))}
          </div>
        )}
      </Section>

      <Section title="JUMP TO PAGE" info="Moves to that page and closes Dev Mode. A phase fires when you land on its rolled page.">
        <div className="dev-line dev-line--tight">
          <input
            className="dev-inp"
            disabled={info.busy}
            type="number"
            inputMode="numeric"
            min="1"
            max={info.totalPages}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            onKeyDown={(e) => e.key === 'Enter' && goToPage()}
          />
          <button className="dev-btn dev-btn--primary" disabled={info.busy} onClick={goToPage}>GO</button>
        </div>
      </Section>

      <Section title="SHOW AN EVENT" info="Use it on an unanswered event. It replaces the current one and closes Dev Mode.">
        <div className="dev-line dev-line--tight">
          <button type="button" className={`dev-field${selected ? ' has-value' : ''}`} disabled={info.busy} onClick={() => setPickerOpen(true)}>
            <span className="dev-field-text">{selected ? selected.label : 'Choose an Event…'}</span>
            {selected && <span className="dev-field-tag">{selected.category}</span>}
            <i className="ti ti-chevron-down" aria-hidden="true" />
          </button>
          <button className="dev-btn dev-btn--primary" disabled={!selected || info.busy} onClick={showNow}>
            SHOW NOW
          </button>
        </div>
      </Section>

      {pickerOpen && (
        <EventPicker
          catalog={catalog}
          selectedKey={selectedKey}
          onSelect={(item) => setSelectedKey(item.key)}
          onClose={() => setPickerOpen(false)}
        />
      )}

      {fire && <FireDialog target={fire} busy={info.busy} onFire={fireNow} onClose={() => setFire(null)} />}
    </>
  );
}