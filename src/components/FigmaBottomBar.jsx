import "./FigmaBottomBar.css";

export default function FigmaBottomBar({
  mode = "manual",
  onModeChange,
  zoom = 100,
  onZoomChange,
  onUndo,
  onRedo,
  onPreview,
  onPublish,
  activeTool = "select",
  onToolChange,
}) {
  return (
    <div className="figma-bar enter">
      <div className="figma-bar__tools">
        <button
          type="button"
          className={`figma-bar__btn ${activeTool === "select" ? "is-active" : ""}`}
          onClick={() => onToolChange && onToolChange("select")}
          title="Select tool (V)"
        >
          <CursorIcon />
        </button>
        <button
          type="button"
          className={`figma-bar__btn ${activeTool === "frame" ? "is-active" : ""}`}
          onClick={() => onToolChange && onToolChange("frame")}
          title="Frame tool (F)"
        >
          <FrameIcon />
        </button>
        <button
          type="button"
          className={`figma-bar__btn ${activeTool === "text" ? "is-active" : ""}`}
          onClick={() => onToolChange && onToolChange("text")}
          title="Text tool (T)"
        >
          <TextIcon />
        </button>
      </div>

      <div className="figma-bar__divider" />

      {/* Mode Switcher Pill */}
      <div className="figma-bar__mode-pill">
        <button
          type="button"
          className={`figma-bar__mode-btn ${mode === "manual" ? "is-active" : ""}`}
          onClick={() => onModeChange("manual")}
        >
          <SlidersIcon />
          <span>Manual</span>
        </button>
        <button
          type="button"
          className={`figma-bar__mode-btn ${mode === "ai" ? "is-active" : ""}`}
          onClick={() => onModeChange("ai")}
        >
          <SparkleIcon />
          <span>AI Assist</span>
        </button>
      </div>

      <div className="figma-bar__divider" />

      <div className="figma-bar__zoom">
        <button
          type="button"
          className="figma-bar__zoom-btn"
          onClick={() => onZoomChange && onZoomChange(Math.max(50, zoom - 10))}
        >
          -
        </button>
        <span className="figma-bar__zoom-val">{zoom}%</span>
        <button
          type="button"
          className="figma-bar__zoom-btn"
          onClick={() => onZoomChange && onZoomChange(Math.min(150, zoom + 10))}
        >
          +
        </button>
      </div>

      <div className="figma-bar__divider" />

      <div className="figma-bar__actions">
        {onUndo && (
          <button type="button" className="figma-bar__action-btn" onClick={onUndo} title="Undo">
            ↩
          </button>
        )}
        {onRedo && (
          <button type="button" className="figma-bar__action-btn" onClick={onRedo} title="Redo">
            ↪
          </button>
        )}
        {onPreview && (
          <button type="button" className="figma-bar__action-btn" onClick={onPreview}>
            Preview
          </button>
        )}
        {onPublish && (
          <button type="button" className="figma-bar__pub-btn" onClick={onPublish}>
            Publish
          </button>
        )}
      </div>
    </div>
  );
}

function CursorIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 2L6 12L8.5 7.5L13 5L2 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
function FrameIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M4 1V13M10 1V13M1 4H13M1 10H13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function TextIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 3H12M7 3V12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function SlidersIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2 3.5H11M2 9.5H11M4.5 2V5M8.5 8V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M6.5 1.5L7.6 5L11 6.5L7.6 8L6.5 11.5L5.4 8L2 6.5L5.4 5L6.5 1.5Z" fill="currentColor" />
    </svg>
  );
}
