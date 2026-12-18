// src/dev/tabs/timelines/FireDialog.jsx
// Small confirm modal for a timeline checkpoint. It sits above the Dev panel
// (the game's ConfirmModal would be hidden behind it). Cancel / Escape / a tap
// outside close only this dialog; FIRE is handled by the caller.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function FireDialog({ target, busy, onFire, onClose }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    // Capture phase: runs before the Dev panel's own Escape handler and stops it.
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return createPortal(
    <div className="dev-layer" onClick={onClose}>
      <div
        className="dev-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-label={`Fire ${target.fullName}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dev-dialog-title">Fire {target.fullName}?</div>
        <div className="dev-dialog-text">
          Page {target.page}. This replaces the current event and closes Dev Mode.
        </div>
        <div className="dev-dialog-btns">
          <button className="dev-btn" ref={cancelRef} onClick={onClose}>CANCEL</button>
          <button className="dev-btn dev-btn--primary" disabled={busy} onClick={onFire}>
            <i className="ti ti-flame" aria-hidden="true" /> FIRE
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}