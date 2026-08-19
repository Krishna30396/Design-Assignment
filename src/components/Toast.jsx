import "./Toast.css";

/**
 * Toast — auto height, 12px radius; Success / Warning / Error.
 * Every destructive or AI-applied change gets a reversible Undo. (spec §07)
 */
export default function Toast({ tone = "success", message, onUndo, onClose }) {
  return (
    <div className={`toast toast--${tone} enter`} role="status">
      <ToneIcon tone={tone} />
      <span className="t-body toast__msg">{message}</span>
      <span className="spacer" />
      {onUndo && (
        <button type="button" className="toast__undo t-button" onClick={onUndo}>
          Undo
        </button>
      )}
      {onClose && (
        <button type="button" className="toast__close" onClick={onClose} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}

function ToneIcon({ tone }) {
  const color =
    tone === "error"
      ? "var(--color-error)"
      : tone === "warning"
        ? "var(--color-warning)"
        : "var(--color-coral)";
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flex: "none" }}>
      <circle cx="8" cy="8" r="8" fill={color} />
      {tone === "success" && (
        <path d="M4.5 8.2L7 10.5L11.5 5.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {tone !== "success" && (
        <path d="M8 4.5V8.7M8 11V11.2" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      )}
    </svg>
  );
}
