import "./Modal.css";

/**
 * Modal / review-sheet shell used by Screens 04, 08, 10.
 * Background scrim is always 12-16% per spec (never a hard block).
 * Clicking the scrim (anywhere outside the sheet) closes it, if onClose
 * is supplied — clicks inside the sheet don't bubble to trigger this since
 * they're checked against e.currentTarget.
 */
export default function Modal({ width = 600, children, className = "", onClose }) {
  return (
    <div
      className="modal-scrim enter-fade"
      onClick={(e) => {
        if (onClose && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`modal-sheet enter ${className}`}
        style={{ width }}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}
