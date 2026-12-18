import { useState } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import { resolveClearSaveLocked, resolveRunActive } from '../../core/systems/gates/settingsGates';
import ConfirmModal from './modal/ConfirmModal';
import './SettingsPanelBody.css';

const TEXT_SPEEDS = [{ id: 'slow', label: 'SLOW' }, { id: 'normal', label: 'NORMAL' }, { id: 'fast', label: 'FAST' }];
const FONT_MIN = 10, FONT_MAX = 20, FONT_DEFAULT = 13;

function FontSizeStepper({ value, onChange }) {
  return (
    <div className="sp-stepper">
      <button className="sp-stepper-btn" onClick={() => onChange(Math.max(FONT_MIN, value - 1))} disabled={value <= FONT_MIN} aria-label="Decrease text size">‹</button>
      <span className="sp-stepper-value">{value}</span>
      <button className="sp-stepper-btn" onClick={() => onChange(Math.min(FONT_MAX, value + 1))} disabled={value >= FONT_MAX} aria-label="Increase text size">›</button>
    </div>
  );
}

function SwitchRow({ label, hint, value, onChange, disabled = false }) {
  return (
    <div className="sp-row">
      <div className="sp-row-text"><span className="sp-row-label">{label}</span>{hint && <span className="sp-row-hint">{hint}</span>}</div>
      <label className="sp-switch"><input type="checkbox" checked={!!value} disabled={disabled} onChange={(e) => onChange(e.target.checked)} /><span className="sp-switch-track" /></label>
    </div>
  );
}

function DisabledRow({ label, hint }) {
  return (
    <div className="sp-row sp-row--disabled">
      <div className="sp-row-text"><span className="sp-row-label">{label}</span>{hint && <span className="sp-row-hint">{hint}</span>}</div>
      <span className="sp-soon-badge">SOON</span>
    </div>
  );
}

function AbandonRunRow() {
  const screen = useGameStore((s) => s.screen);
  const exitRun = useGameStore((s) => s.exitRun);
  const [open, setOpen] = useState(false);
  if (!resolveRunActive(screen)) return null;
  return (
    <>
      <div className="sp-danger-row">
        <div className="sp-row-text"><span className="sp-row-label">ABANDON CURRENT RUN</span><span className="sp-row-hint">End this run and return to the menu.</span></div>
        <button className="sp-danger-btn" onClick={() => setOpen(true)}>END RUN</button>
      </div>
      <ConfirmModal open={open} icon="ti-door-exit" title="Abandon this run?" confirmLabel="END RUN" cancelLabel="CANCEL" onConfirm={() => { exitRun(); setOpen(false); }} onCancel={() => setOpen(false)} danger>
        You’ll return to the main menu. Progress on <em>this run</em> cannot be recovered.
      </ConfirmModal>
    </>
  );
}

function ClearSaveRow() {
  const clearSaveData = useGameStore((s) => s.clearSaveData);
  const screen = useGameStore((s) => s.screen);
  const [open, setOpen] = useState(false);
  const locked = resolveClearSaveLocked(screen);
  return (
    <>
      <div className="sp-danger-row">
        <div className="sp-row-text">
          <span className="sp-row-label">CLEAR SAVE DATA</span>
          <span className="sp-row-hint">{locked ? 'Cannot be cleared mid-run. Return to the Menu or Title first.' : 'Permanently deletes your profile, GEM, purchases, CGs, epilogues and leaderboard on this device. Cannot be undone.'}</span>
        </div>
        <button className="sp-danger-btn" disabled={locked} onClick={() => setOpen(true)}>CLEAR</button>
      </div>
      <ConfirmModal open={open} icon="ti-alert-triangle" title="Clear save data?" confirmLabel="CLEAR DATA" cancelLabel="CANCEL" onConfirm={() => { clearSaveData(); setOpen(false); }} onCancel={() => setOpen(false)} danger>
        This erases <em>everything</em> saved on this device: your name, GEM, purchased Tales and Arcs, CGs, epilogues and leaderboard. This cannot be undone.
      </ConfirmModal>
    </>
  );
}

// `onOpenAbout` is optional: when given, an About row is shown.
export default function SettingsPanelBody({ onOpenAbout }) {
  const screen = useGameStore((s) => s.screen);
  const text_speed = useGameStore((s) => s.text_speed);
  const font_size = useGameStore((s) => s.font_size);
  const animations_enabled = useGameStore((s) => s.animations_enabled);
  const setTextSpeed = useGameStore((s) => s.setTextSpeed);
  const setFontSize = useGameStore((s) => s.setFontSize);
  const setAnimationsEnabled = useGameStore((s) => s.setAnimationsEnabled);

  return (
    <div className="sp-body">
      {screen === 'game' && <div className="sp-group"><div className="sp-group-title sp-group-title--danger">RUN</div><AbandonRunRow /></div>}

      <div className="sp-group">
        <div className="sp-group-title">DISPLAY</div>
        <div className="sp-row">
          <div className="sp-row-text"><span className="sp-row-label">Text Speed</span><span className="sp-row-hint">How fast dialogue types out.</span></div>
          <div className="sp-speed-group">
            {TEXT_SPEEDS.map((s) => <button key={s.id} className={`sp-speed-btn ${text_speed === s.id ? 'active' : ''}`} aria-pressed={text_speed === s.id} onClick={() => setTextSpeed(s.id)}>{s.label}</button>)}
          </div>
        </div>
        <div className="sp-row">
          <div className="sp-row-text"><span className="sp-row-label">Text Size</span><span className="sp-row-hint">Size of event and dialogue text.</span></div>
          <FontSizeStepper value={font_size ?? FONT_DEFAULT} onChange={setFontSize} />
        </div>
        <SwitchRow label="Animations" hint={animations_enabled ? 'Normal speed.' : 'Faster transitions.'} value={animations_enabled} onChange={setAnimationsEnabled} />
        <DisabledRow label="Volume" hint="Music and sound effects." />
      </div>

      {onOpenAbout && (
        <div className="sp-group">
          <div className="sp-group-title">ABOUT</div>
          <button className="sp-row sp-row--link" onClick={onOpenAbout}>
            <div className="sp-row-text"><span className="sp-row-label">About</span><span className="sp-row-hint">Version, credits, and terms.</span></div>
            <i className="ti ti-chevron-right sp-chev" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="sp-group"><div className="sp-group-title sp-group-title--danger">DATA</div><ClearSaveRow /></div>
    </div>
  );
}
