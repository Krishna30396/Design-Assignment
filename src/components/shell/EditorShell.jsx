import TopBar from "./TopBar.jsx";
import LeftRail from "./LeftRail.jsx";
import HistorySidebar from "../HistorySidebar.jsx";
import "./EditorShell.css";

/**
 * Editor Shell — the one reusable frame behind screens 05-08 (and 09/10 as
 * an overlay host). Geometry is exactly spec §05/§17: 56px top bar, 56px
 * left rail, fluid canvas, 340px inspector that never shifts the canvas
 * when its *content* changes mode — only an explicit collapse resizes it.
 */
export default function EditorShell({
  projectName,
  railActive,
  onRailChange,
  canvas,
  inspector,
  inspectorCollapsed = false,
  onToggleInspector,
  onPreview,
  onPublish,
  onUndo,
  onRedo,
  zoom,
  onZoomChange,
  saveStatus,
  history, // Past Changes entries for the History Log drawer
  onRestore,
  children, // optional overlay layer: modals, toasts — anchored to the whole shell
}) {
  return (
    <div className="editor-shell" style={{ position: "relative" }}>
      <TopBar
        projectName={projectName}
        onPreview={onPreview}
        onPublish={onPublish}
        onUndo={onUndo}
        onRedo={onRedo}
        zoom={zoom}
        onZoomChange={onZoomChange}
        saveStatus={saveStatus}
      />
      <div className="editor-shell__body">
        <LeftRail active={railActive} onChange={onRailChange} />
        <div className="editor-shell__canvas-wrap">
          <div className="editor-shell__canvas-pad">{canvas}</div>
        </div>
        <div className={`editor-shell__inspector ${inspectorCollapsed ? "is-collapsed" : ""}`}>
          {inspectorCollapsed ? (
            <button
              type="button"
              className="inspector-collapse-tab"
              onClick={onToggleInspector}
              aria-label="Expand panel"
            >
              <ChevronIcon />
              <span className="inspector-collapse-tab__label t-label">ASSISTANT</span>
            </button>
          ) : (
            inspector
          )}
        </div>
      </div>
      {children}
      <HistorySidebar entries={history} onRestore={onRestore} />
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M4 2.5L8 6L4 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
