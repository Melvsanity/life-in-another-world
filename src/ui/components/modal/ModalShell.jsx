// Shared centered-modal frame (styles: modal.css). Portal to <body>; Escape + backdrop close it.
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function ModalShell({ onClose, labelledBy, className = '', children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return createPortal(
    <div className="modal-scrim" onClick={onClose}>
      <div className={`modal-panel ${className}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><i className="ti ti-x" aria-hidden="true" /></button>
        {children}
      </div>
    </div>,
    document.body
  );
}
