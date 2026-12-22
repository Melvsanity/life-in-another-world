// Shared frame for every modal: portal, dialog ARIA, focus handling and animation.
// Escape and backdrop close it only when `onClose` is given. The looks come from backdropClass / panelClass.
// Put data-autofocus on the control that should get focus; otherwise the panel does.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { modalOverlay, modalPop } from '../motionVariants';
import { useVariants } from '../../../hooks/useVariants';
import './modal.css';

const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';
const openModals = []; // the last entry is on top and is the only one that handles keys

export default function ModalShell({
  onClose, role = 'dialog', labelledBy, describedBy, label, portal = true,
  backdropClass = 'modal-scrim', panelClass = 'modal-panel', closeClass, children,
}) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const overlay = useVariants(modalOverlay);
  const pop = useVariants(modalPop);

  // Runs once per modal, so a new onClose function never steals focus back.
  useEffect(() => {
    const panel = panelRef.current;
    const opener = document.activeElement;
    openModals.push(panel);
    (panel.querySelector('[data-autofocus]') ?? panel).focus();

    const onKey = (e) => {
      if (openModals[openModals.length - 1] !== panel) return;
      if (e.key === 'Escape') { closeRef.current?.(); return; }
      if (e.key !== 'Tab') return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      const first = items[0] ?? panel;
      const last = items[items.length - 1] ?? panel;
      const at = document.activeElement;
      const outside = !panel.contains(at) || at === panel;
      if (e.shiftKey && (outside || at === first)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (!panel.contains(at) || at === last)) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      openModals.splice(openModals.indexOf(panel), 1);
      opener?.focus?.();
    };
  }, []);

  const onBackdrop = (e) => {
    e.stopPropagation();
    if (e.target === e.currentTarget) closeRef.current?.();
  };

  const modal = (
    <motion.div className={backdropClass} onClick={onBackdrop} variants={overlay} initial="initial" animate="animate" exit="exit">
      <motion.div
        ref={panelRef} tabIndex={-1} className={`modal-frame ${panelClass}`} role={role} aria-modal="true"
        aria-labelledby={labelledBy} aria-describedby={describedBy} aria-label={label}
        variants={pop} initial="initial" animate="animate" exit="exit"
      >
        {onClose && closeClass && <button className={closeClass} onClick={onClose} aria-label="Close"><i className="ti ti-x" aria-hidden="true" /></button>}
        {children}
      </motion.div>
    </motion.div>
  );
  return portal ? createPortal(modal, document.body) : modal;
}
