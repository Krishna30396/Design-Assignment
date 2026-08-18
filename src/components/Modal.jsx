import "./Modal.css";

/**
 * Modal / review-sheet shell used by Screens 04, 08, 10.
 * Background scrim is always 12-16% per spec (never a hard block).
 */
export default function Modal({ width = 600, children, className = "" }) {
  return (
    <div className="modal-scrim enter-fade">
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
