import "./TopBar.css";

/**
 * Top bar — 56px fixed. Product mark / project name / Preview / Publish / account.
 * (spec §17 C: "Arch. Editor / Project Untitled / Preview / Publish / account")
 */
export default function TopBar({
  projectName = "Untitled Project",
  onPreview,
  onPublish,
  extraLeft = null,
}) {
  return (
    <header className="top-bar">
      <div className="row" style={{ gap: "var(--space-3)" }}>
        <span className="top-bar__mark t-label" style={{ letterSpacing: "0.02em" }}>
          Arch. Editor
        </span>
        <span className="top-bar__divider" />
        <span className="t-body c-ink" style={{ fontWeight: 500 }}>
          {projectName}
        </span>
        {extraLeft}
      </div>
      <span className="spacer" />
      <div className="row" style={{ gap: "var(--space-3)" }}>
        <button type="button" className="top-bar__ghost t-button" onClick={onPreview}>
          Preview
        </button>
        <button type="button" className="top-bar__publish t-button" onClick={onPublish}>
          Publish
        </button>
        <span className="top-bar__avatar" aria-hidden="true">
          A
        </span>
      </div>
    </header>
  );
}
