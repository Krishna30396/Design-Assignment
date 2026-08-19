import { useEffect, useRef, useState } from "react";
import HistoryDiffModal from "./HistoryDiffModal.jsx";
import "./HistorySidebar.css";

/**
 * Past Changes / History Log — floating pill + drawer, top-left of the
 * canvas. Entries are supplied by the screen (real edits, not mock data);
 * see Screen06Editor's `history` state and `handleRestore`.
 */
export default function HistorySidebar({ entries = [], onRestore }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRev, setSelectedRev] = useState(null);
  const [isExpanded, setIsExpanded] = useState(true);
  const drawerRef = useRef(null);
  const triggerRef = useRef(null);

  // Clicking anywhere outside the drawer (or its trigger pill) closes it,
  // same as the diff modal's scrim-click behavior.
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (drawerRef.current?.contains(e.target)) return;
      if (triggerRef.current?.contains(e.target)) return;
      setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`history-pill-btn ${isOpen ? "is-active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Past Changes"
      >
        <HistoryIcon />
        {entries.length > 0 && (
          <span className="history-pill-btn__badge t-label">{entries.length}</span>
        )}
      </button>

      {isOpen && (
        <div className="history-drawer enter-fade" ref={drawerRef}>
          <div className="history-drawer__header">
            <div className="row" style={{ gap: 8 }}>
              <HistoryIcon />
              <span className="t-h2 c-ink" style={{ fontSize: 16 }}>Past Changes</span>
            </div>
            <button type="button" className="history-drawer__close" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="history-drawer__body">
            <div className="history-drawer__section-head" onClick={() => setIsExpanded(!isExpanded)}>
              <span className="t-label c-muted">ALL PAST CHANGES ({entries.length})</span>
              <ChevronIcon rotated={!isExpanded} />
            </div>

            {isExpanded && (
              <div className="history-drawer__list">
                {entries.length === 0 && (
                  <p className="t-small c-muted" style={{ padding: "var(--space-2)" }}>
                    No edits yet — changes you or the AI make will show up here.
                  </p>
                )}
                {entries.map((rev) => (
                  <div
                    key={rev.id}
                    className="history-drawer__card"
                    onClick={() => {
                      setSelectedRev(rev);
                      setIsOpen(false);
                    }}
                  >
                    <div className="row" style={{ gap: 8, marginBottom: 6 }}>
                      <span
                        className={`history-tag history-tag--${rev.type}`}
                        title={rev.type === "ai" ? "AI edit" : "Human edit"}
                      >
                        {rev.type === "ai" ? <SparkleIcon /> : <UserIcon />}
                      </span>
                      <span className="spacer" />
                      <span className="t-small c-muted">{rev.time}</span>
                    </div>
                    <h4 className="t-body c-ink history-drawer__card-title">{rev.title}</h4>
                    <span className="t-small c-muted" style={{ marginTop: 4, display: "block" }}>
                      📍 {rev.location}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {selectedRev && (
        <HistoryDiffModal revision={selectedRev} onClose={() => setSelectedRev(null)} onRestore={onRestore} />
      )}
    </>
  );
}

function HistoryIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <path d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z" fill="currentColor" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ChevronIcon({ rotated }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: rotated ? "rotate(-90deg)" : "none", transition: "transform 180ms ease" }}>
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
