import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import FigmaBottomBar from "../components/FigmaBottomBar.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen05FirstDraft.css";

const RATIONALE = [
  { id: "r1", sectionId: "hero", title: "Hero", text: "Lead with the product story before the catalog." },
  { id: "r2", sectionId: "featured", title: "Product grid", text: "Give buyers an early path into discovery." },
  { id: "r3", sectionId: "proof", title: "Reviews", text: "Place trust close to purchase intent." },
];

const CHIPS = ["More premium", "Less crowded", "More product-focused", "More playful", "I'll describe what I have in mind"];

/** Screen 05 — First Draft + Design Rationale (spec §05) */
export default function Screen05FirstDraft({ template, brandName, onContinueToEditor, onGoResponsive, onPublish }) {
  const [collapsed, setCollapsed] = useState(true);
  const [highlightId, setHighlightId] = useState(null);
  const [scrollTo, setScrollTo] = useState(null);
  const [review, setReview] = useState(null);
  const [toast, setToast] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [mode, setMode] = useState("manual");
  const [activeTool, setActiveTool] = useState("select");

  const requestChange = (chip) => {
    setReview({
      request: chip === CHIPS[4] ? "Custom request" : `Make it feel ${chip.replace("More ", "more ").replace("Less ", "less ")}.`,
      changes: [
        { id: "c1", location: "Hero", after: "Reduce text density", before: "Current: two-line subhead" },
        { id: "c2", location: "Product grid", after: "Increase spacing between cards", before: "Current: 16px gap" },
      ],
    });
  };

  const handleToolChange = (tool) => {
    setActiveTool(tool);
    setToast(`Tool switched to: ${tool.toUpperCase()}`);
  };

  return (
    <>
    <EditorShell
      projectName={brandName}
      railActive="sections"
      canvas={
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            cursor: activeTool === "frame" ? "crosshair" : activeTool === "text" ? "text" : "default",
          }}
        >
          <div
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "top center",
              transition: "transform 180ms ease",
              width: "100%",
              height: "100%",
            }}
          >
            <WebsitePreview
              template={template}
              interactive={false}
              highlightId={highlightId}
              scrollToId={scrollTo}
            />
          </div>
        </div>
      }
      inspectorCollapsed={collapsed}
      onToggleInspector={() => setCollapsed((c) => !c)}
      inspector={
        <div className="s05__panel">
          <div className="row" style={{ padding: "var(--space-5) var(--space-5) 0" }}>
            <span className="t-h2 c-ink">Here's why I built it this way.</span>
            <button
              className="s05__collapse-btn"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse panel"
            >
              ›
            </button>
          </div>
          <p className="t-body c-muted" style={{ padding: "0 var(--space-5)", marginTop: 8 }}>
            I used your direction to prioritize product discovery, craftsmanship and trust.
          </p>

          <div className="s05__rationale-list">
            {RATIONALE.map((r) => (
              <button
                type="button"
                key={r.id}
                className="s05__rationale-item"
                onMouseEnter={() => setHighlightId(r.sectionId)}
                onMouseLeave={() => setHighlightId(null)}
                onClick={() => setScrollTo(r.sectionId)}
              >
                <span className="row" style={{ gap: 8 }}>
                  <span className="s05__rationale-dot" aria-hidden="true" />
                  <span className="t-body c-ink" style={{ fontWeight: 500 }}>
                    {r.title}
                  </span>
                </span>
                <span className="t-small c-muted">{r.text}</span>
              </button>
            ))}
          </div>

          <div className="spacer" />

          <div className="s05__chips">
            {CHIPS.map((c) => (
              <button key={c} type="button" className="s05__chip t-small" onClick={() => requestChange(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="s05__prompt-row">
            <input className="s05__prompt t-body" placeholder="What would you like to change?" />
          </div>

          <div style={{ padding: "0 var(--space-5) var(--space-5)" }}>
            <button className="s05__continue t-button" onClick={onContinueToEditor}>
              Continue to editor →
            </button>
          </div>
        </div>
      }
      onPreview={onGoResponsive}
      onPublish={onPublish}
    >
      {review && (
        <ChangeReviewModal
          request={review.request}
          changes={review.changes}
          onCancel={() => setReview(null)}
          onApply={() => {
            setReview(null);
            setToast("Changes applied");
          }}
        />
      )}
      {toast && (
        <div className="s05__toast-host">
          <Toast message={toast} onUndo={() => setToast(null)} onClose={() => setToast(null)} />
        </div>
      )}
    </EditorShell>

      <FigmaBottomBar
        mode={mode}
        onModeChange={(m) => {
          setMode(m);
          onContinueToEditor();
        }}
        activeTool={activeTool}
        onToolChange={handleToolChange}
        zoom={zoom}
        onZoomChange={setZoom}
        onUndo={() => setToast("Undo")}
        onRedo={() => setToast("Redo")}
      />
    </>
  );
}
