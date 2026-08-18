import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import Button from "../components/Button.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen09Responsive.css";

const DEVICES = [
  { key: "desktop", label: "Desktop", width: "100%" },
  { key: "tablet", label: "Tablet", width: 768 },
  { key: "mobile", label: "Mobile", width: 390 },
];

/** Screen 09 — Responsive Preview (spec §09) */
export default function Screen09Responsive({ template, brandName, onBackToEditor, onPublish }) {
  const [device, setDevice] = useState("mobile");
  const [issueState, setIssueState] = useState("present"); // present | proposed | applied | kept
  const [toast, setToast] = useState(null);
  const current = DEVICES.find((d) => d.key === device);

  return (
    <EditorShell
      projectName={brandName}
      railActive="sections"
      inspectorCollapsed
      onToggleInspector={() => {}}
      inspector={<div />}
      onPreview={onBackToEditor}
      onPublish={onPublish}
      canvas={
        <div className="s09">
          <div className="s09__switcher">
            {DEVICES.map((d) => (
              <button
                key={d.key}
                className={`s09__switch-btn t-small ${device === d.key ? "is-active" : ""}`}
                onClick={() => setDevice(d.key)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="s09__viewport-wrap">
            <div
              className={`s09__viewport device-${device}`}
              style={{ width: current.width }}
            >
              <WebsitePreview template={template} interactive={false} />

              {device === "mobile" && issueState !== "kept" && (
                <div className={`s09__issue ${issueState === "applied" ? "is-resolved" : ""}`}>
                  <div className="s09__issue-marker" />
                  {issueState === "present" && (
                    <div className="s09__issue-card enter-fade">
                      <p className="t-small c-ink" style={{ fontWeight: 500 }}>
                        CTA wraps to two lines on mobile.
                      </p>
                      <p className="t-small c-muted" style={{ marginTop: 2 }}>
                        This change also affects mobile.
                      </p>
                      <div className="row" style={{ gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
                        <Button variant="primary" onClick={() => setIssueState("proposed")}>
                          Fix automatically
                        </Button>
                        <Button variant="secondary" onClick={() => setIssueState("kept")}>
                          Keep current version
                        </Button>
                      </div>
                    </div>
                  )}
                  {issueState === "proposed" && (
                    <div className="s09__issue-card enter-fade">
                      <p className="t-small c-ink" style={{ fontWeight: 500 }}>
                        Proposed: shorten CTA label for mobile.
                      </p>
                      <div className="row" style={{ gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
                        <Button
                          variant="primary"
                          onClick={() => {
                            setIssueState("applied");
                            setToast("Responsive fix applied");
                          }}
                        >
                          Apply
                        </Button>
                        <Button variant="secondary" onClick={() => setIssueState("present")}>
                          Back
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {toast && (
            <div className="s09__toast-host">
              <Toast message={toast} onUndo={() => setIssueState("present")} onClose={() => setToast(null)} />
            </div>
          )}
        </div>
      }
    />
  );
}
