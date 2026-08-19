import Modal from "./Modal.jsx";
import Button from "./Button.jsx";
import SectionPreview from "./SectionPreview.jsx";
import "./HistoryDiffModal.css";

/**
 * Before/after popup for one History Log entry. Left/right panes show a
 * real screenshot of that section (captured with html2canvas at edit time),
 * with the After shot outlined in coral and badged "Changed" so it's obvious
 * which side is which. If no screenshot was captured for an entry (older
 * entries, or a capture that failed), it falls back to a typographic
 * SectionPreview built from the same before/after content instead of a
 * blank box. No separate modified-fields table — the popup is the diff.
 * "Restore" reverts just that section's content, not the whole page, and
 * closes the popup right away — the parent screen surfaces its own toast.
 */
export default function HistoryDiffModal({ revision, onClose, onRestore }) {
  const hasContent = revision.beforeContent && Object.keys(revision.beforeContent).length > 0;

  const handleRestore = () => {
    onRestore && onRestore(revision);
    onClose();
  };

  return (
    <Modal width={780} onClose={onClose}>
      <button
        type="button"
        className="diff-modal__close-x"
        onClick={onClose}
        title="Close preview"
        aria-label="Close preview"
      >
        ×
      </button>
      <div className="diff-modal__top">
        <div className="row" style={{ gap: 8 }}>
          <span
            className={`history-tag history-tag--${revision.type}`}
            title={revision.type === "ai" ? "AI edit" : "Human edit"}
          >
            {revision.type === "ai" ? <SparkleIcon /> : <UserIcon />}
          </span>
          <span className="t-small c-muted">• {revision.time}</span>
          <span className="t-small c-muted">• 📍 {revision.location}</span>
        </div>
        <h3 className="t-h2 c-ink" style={{ marginTop: 8 }}>
          {revision.title}
        </h3>
        <p className="t-small c-muted" style={{ marginTop: 2 }}>
          {revision.summary}
        </p>
      </div>

      {hasContent ? (
        <div className="diff-modal__grid">
          <div className="diff-modal__column">
            <div className="diff-modal__col-header">
              <span className="t-label c-muted">BEFORE</span>
            </div>
            {revision.beforeImage ? (
              <img className="diff-modal__shot" src={revision.beforeImage} alt="Section before this change" />
            ) : (
              <SectionPreview content={revision.beforeContent} changedKeys={revision.changes.map((c) => c.field.toLowerCase())} />
            )}
          </div>
          <div className="diff-modal__column">
            <div className="diff-modal__col-header">
              <span className="t-label c-coral">AFTER</span>
            </div>
            {revision.afterImage ? (
              <div className="diff-modal__shot-wrap">
                <img className="diff-modal__shot diff-modal__shot--changed" src={revision.afterImage} alt="Section after this change" />
                <span className="diff-modal__shot-badge">Changed</span>
              </div>
            ) : (
              <SectionPreview content={revision.afterContent} changedKeys={revision.changes.map((c) => c.field.toLowerCase())} variant="after" />
            )}
          </div>
        </div>
      ) : (
        <p className="t-small c-muted" style={{ margin: "var(--space-5) 0" }}>
          This entry marks a project-level change with no section content to compare.
        </p>
      )}

      <div className="row diff-modal__footer" style={{ marginTop: 20 }}>
        <button type="button" className="crv__ghost t-small" onClick={onClose}>
          Cancel
        </button>
        <span className="spacer" />
        {hasContent && (
          <Button variant="primary" onClick={handleRestore}>
            Restore this version
          </Button>
        )}
      </div>
    </Modal>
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
