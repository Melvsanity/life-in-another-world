// Confirmation dialog. Focus starts on Cancel; Escape and backdrop cancel. Wrap emphasis in <em>.
import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../../../core/store/gameStore';
import './ConfirmModal.css';

function Dialog({ title, icon, danger, confirmLabel, cancelLabel, onConfirm, onCancel, children }) {
  const animationsOn = useGameStore((s) => s.animations_enabled);
  const t = (d) => ({ duration: animationsOn ? d : 0, ease: 'easeOut' });
  const cancelRef = useRef(null);
  const titleId = useId();
  const bodyId = useId();
  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return createPortal(
    <motion.div className="cm-backdrop" onClick={onCancel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t(0.18)}>
      <motion.div className={`cm-panel ${danger ? 'cm-panel--danger' : ''}`} role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }} transition={t(0.2)}>
        <div className="cm-icon" aria-hidden="true"><i className={`ti ${icon ?? (danger ? 'ti-alert-triangle' : 'ti-info-circle')}`} /></div>
        <h2 className="cm-title" id={titleId}>{title}</h2>
        <p className="cm-message" id={bodyId}>{children}</p>
        <div className="cm-buttons">
          <button className="cm-btn cm-btn--cancel" ref={cancelRef} onClick={onCancel}>{cancelLabel ?? 'CANCEL'}</button>
          <button className="cm-btn cm-btn--confirm" onClick={onConfirm}>{confirmLabel ?? 'CONFIRM'}</button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function ConfirmModal({ open, ...props }) {
  return <AnimatePresence>{open && <Dialog key="confirm" {...props} />}</AnimatePresence>;
}
