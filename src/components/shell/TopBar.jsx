import "./TopBar.css";

export default function TopBar({
  variant = "editor", // "editor" | "dashboard"
  projectName = "Project Untitled",
  onPreview,
  onPublish,
  onUndo,
  onRedo,
  zoom,
  onZoomChange,
  saveStatus = "saved", // "saved" | "saving" | "offline"
  extraLeft = null,
}) {
  if (variant === "dashboard") {
    return (
      <header className="top-bar">
        <div className="row" style={{ gap: "var(--space-6)" }}>
          <span className="top-bar__mark t-label" style={{ letterSpacing: "0.02em", color: "var(--color-ink)", fontWeight: 600, fontSize: 14 }}>
            Arch.
          </span>
          <span className="t-body" style={{ fontSize: 13, color: "var(--color-muted)" }}>Projects</span>
          <span className="t-body c-ink" style={{ fontSize: 13, fontWeight: 600 }}>Templates</span>
          <span className="t-body" style={{ fontSize: 13, color: "var(--color-muted)" }}>Assets</span>
        </div>
        <span className="spacer" />
        <div className="row" style={{ gap: "var(--space-4)" }}>
          <SearchIcon />
          <UserIcon />
        </div>
      </header>
    );
  }

  return (
    <header className="top-bar">
      <div className="row" style={{ gap: "var(--space-3)" }}>
        <span className="top-bar__mark t-label" style={{ letterSpacing: "0.02em", color: "var(--color-muted)" }}>
          Arch. Editor
        </span>
        <span className="top-bar__divider" />
        <span className="t-body c-ink" style={{ fontWeight: 500 }}>
          {projectName}
        </span>
        {(onUndo || onRedo) && (
          <div className="top-bar__history-controls">
            <button type="button" className="top-bar__icon-btn" onClick={onUndo} title="Undo" aria-label="Undo">
              <UndoIcon />
            </button>
            <button type="button" className="top-bar__icon-btn" onClick={onRedo} title="Redo" aria-label="Redo">
              <RedoIcon />
            </button>
          </div>
        )}
        {extraLeft}
      </div>

      {/* Truly centered regardless of how wide the left/right groups are —
          absolute + translateX against the header's own position:relative,
          not a flex child, so it never nudges when Undo/Redo or zoom show up. */}
      <div className="top-bar__save-status" data-state={saveStatus}>
        {saveStatus === "saving" ? (
          <SpinnerIcon />
        ) : saveStatus === "offline" ? (
          <OfflineIcon />
        ) : (
          <CheckIcon />
        )}
        <span>
          {saveStatus === "saving"
            ? "Saving…"
            : saveStatus === "offline"
            ? "Offline — progress saved"
            : "Progress saved"}
        </span>
      </div>

      <span className="spacer" />
      <div className="row" style={{ gap: "var(--space-3)" }}>
        {typeof zoom === "number" && (
          <div className="top-bar__zoom">
            <button
              type="button"
              className="top-bar__icon-btn top-bar__icon-btn--sm"
              onClick={() => onZoomChange && onZoomChange(Math.max(25, zoom - 10))}
              title="Zoom out"
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="top-bar__zoom-value">{zoom}%</span>
            <button
              type="button"
              className="top-bar__icon-btn top-bar__icon-btn--sm"
              onClick={() => onZoomChange && onZoomChange(Math.min(200, zoom + 10))}
              title="Zoom in"
              aria-label="Zoom in"
            >
              +
            </button>
          </div>
        )}
        {onPreview && (
          <button type="button" className="top-bar__ghost t-button" onClick={onPreview}>
            Preview
          </button>
        )}
        <button type="button" className="top-bar__publish t-button" onClick={onPublish}>
          Publish
        </button>
        <UserIcon />
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function UndoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h9a5 5 0 0 1 0 10h-2" />
      <polyline points="8 5 4 10 8 15" />
    </svg>
  );
}

function RedoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10h-9a5 5 0 0 0 0 10h2" />
      <polyline points="16 5 20 10 16 15" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="top-bar__spinner">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="42 100" />
    </svg>
  );
}

function OfflineIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
      <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
      <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
      <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
  );
}

function UserIcon() {
  return (
    <div style={{ width: 28, height: 28, borderRadius: 14, background: "var(--color-ink)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-on-accent)", cursor: 'pointer' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  );
}
