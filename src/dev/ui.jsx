// src/dev/ui.jsx
import { useState } from 'react';

// `info` (optional) adds an info icon on the right of the label; tapping it
// opens/closes a short note under the label.
export function Section({ title, info, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="dev-section">
      <div className="dev-label-row">
        <span className="dev-label">{title}</span>
        {info && (
          <button
            type="button"
            className={`dev-info-btn${open ? ' is-on' : ''}`}
            aria-label={`About ${title}`}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <i className="ti ti-info-circle" aria-hidden="true" />
          </button>
        )}
      </div>
      {info && open && <div className="dev-note">{info}</div>}
      {children}
    </div>
  );
}

// Compact [-] value [+] control. `inline` puts the label on the left and the
// controls on the right (for list rows); otherwise it is a grid cell.
export function Stepper({ label, value, step, onChange, format, inline }) {
  return (
    <div className={`dev-stepper${inline ? ' dev-stepper--inline' : ''}`}>
      <div className="dev-stepper-label">
        {label} <i>±{step}</i>
      </div>
      <div className="dev-stepper-ctl">
        <button type="button" aria-label={`${label} minus ${step}`} onClick={() => onChange(value - step)}>
          <i className="ti ti-minus" aria-hidden="true" />
        </button>
        <span>{format ? format(value) : value}</span>
        <button type="button" aria-label={`${label} plus ${step}`} onClick={() => onChange(value + step)}>
          <i className="ti ti-plus" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// One row of label/value cells separated by hairlines.
export function StateRow({ items }) {
  return (
    <div className="dev-state">
      {items.map(([label, value]) => (
        <div key={label} className="dev-state-cell">
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

export function ListRow({ title, sub, children }) {
  return (
    <div className="dev-list-row">
      <div className="dev-list-text">
        <div>{title}</div>
        {sub && <small>{sub}</small>}
      </div>
      {children}
    </div>
  );
}

export function Hint({ children }) {
  return (
    <div className="dev-hint">
      <i className="ti ti-info-circle" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}