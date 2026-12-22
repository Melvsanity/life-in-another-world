// Confirmation dialog. Focus starts on Cancel; Escape and backdrop cancel. Wrap emphasis in <em>.
import { useId } from 'react';
import { AnimatePresence } from 'framer-motion';
import ModalShell from './ModalShell';
import './ConfirmModal.css';

function Dialog({ title, icon, danger, confirmLabel, cancelLabel, onConfirm, onCancel, children }) {
  const titleId = useId();
  const bodyId = useId();
  return (
    <ModalShell onClose={onCancel} role="alertdialog" labelledBy={titleId} describedBy={bodyId} backdropClass="cm-backdrop" panelClass={`cm-panel ${danger ? 'cm-panel--danger' : ''}`}>
      <div className="cm-icon" aria-hidden="true"><i className={`ti ${icon ?? (danger ? 'ti-alert-triangle' : 'ti-info-circle')}`} /></div>
      <h2 className="cm-title" id={titleId}>{title}</h2>
      <p className="cm-message" id={bodyId}>{children}</p>
      <div className="cm-buttons">
        <button className="cm-btn cm-btn--cancel" data-autofocus onClick={onCancel}>{cancelLabel ?? 'CANCEL'}</button>
        <button className="cm-btn cm-btn--confirm" onClick={onConfirm}>{confirmLabel ?? 'CONFIRM'}</button>
      </div>
    </ModalShell>
  );
}

export default function ConfirmModal({ open, ...props }) {
  return <AnimatePresence>{open && <Dialog key="confirm" {...props} />}</AnimatePresence>;
}
