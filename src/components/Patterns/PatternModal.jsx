import styles from './PatternModal.module.css';

export function PatternModal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Pattern demonstration modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Close modal"
          onClick={onClose}
        >
          Close
        </button>
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  );
}
