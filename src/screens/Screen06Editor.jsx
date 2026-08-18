import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import InspectorTabs from "../components/InspectorTabs.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import ConflictModal from "../components/ConflictModal.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen06Editor.css";

/**
 * Screens 06 (Hybrid Editor) + 07 (Manual Edit) — spec explicitly calls
 * these the same shell with only the inspector context changing, so one
 * component drives both via the Manual/AI Assist tab (InspectorTabs).
 */
export default function Screen06Editor({ template, brandName, onGoResponsive, onPublish }) {
  const [selectedId, setSelectedId] = useState("hero");
  const [tab, setTab] = useState("manual");
  const [fields, setFields] = useState({ headline: "Architecture for the modern era.", subheading: "We design spaces that blend minimal aesthetics with functional brilliance.", top: 120, bottom: 120, bg: "warm" });
  const [manualDirty, setManualDirty] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [review, setReview] = useState(null);
  const [conflict, setConflict] = useState(null);
  const [toast, setToast] = useState(null);

  const selected = template.sections.find((s) => s.id === selectedId);

  const updateField = (key, value) => {
    setFields((f) => ({ ...f, [key]: value }));
    setManualDirty(true);
  };

  const submitAI = () => {
    if (!aiPrompt.trim()) return;
    setReview({
      request: aiPrompt,
      changes: manualDirty
        ? [
            { id: "c1", location: selected?.label?.split(" — ")[0] || "Section", after: "Reduce top padding to 64px", before: "Your edit: 120px", conflict: true },
          ]
        : [
            { id: "c1", location: selected?.label?.split(" — ")[0] || "Section", after: "Tighten heading + body rhythm", before: "Current spacing" },
            { id: "c2", location: "Layout", after: "Align CTA to content column", before: "Current: full width" },
          ],
    });
  };

  const handleApply = (applied) => {
    setReview(null);
    if (applied.some((c) => c.conflict)) {
      setConflict({
        userVersion: `Top padding ${fields.top}px (your edit)`,
        aiVersion: "Top padding 64px (suggested)",
      });
    } else {
      setToast("Changes applied");
    }
  };

  return (
    <EditorShell
      projectName={brandName}
      railActive="sections"
      canvas={
        <WebsitePreview
          template={template}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onAI={(id) => {
            setSelectedId(id);
            setTab("ai");
          }}
        />
      }
      onPreview={onGoResponsive}
      onPublish={onPublish}
      inspector={
        <div className="s06__inspector">
          <InspectorTabs active={tab} onChange={setTab} />

          {!selected ? (
            <div className="s06__empty">
              <p className="t-body c-muted">Select a section on the canvas to start editing.</p>
            </div>
          ) : tab === "manual" ? (
            <div className="s06__manual">
              <Group title="Alignment">
                <div className="s06__align-row">
                  {["Left", "Center", "Right"].map((a) => (
                    <button key={a} className="s06__align-btn" title={a} aria-label={a}>
                      {a[0]}
                    </button>
                  ))}
                </div>
              </Group>

              <Group title="Typography">
                <label className="s06__field">
                  <span className="t-label c-muted">Headline</span>
                  <input
                    className="s06__input t-body"
                    value={fields.headline}
                    onChange={(e) => updateField("headline", e.target.value)}
                  />
                </label>
                <label className="s06__field">
                  <span className="t-label c-muted">Subheading</span>
                  <textarea
                    className="s06__input s06__textarea t-body"
                    rows={3}
                    value={fields.subheading}
                    onChange={(e) => updateField("subheading", e.target.value)}
                  />
                </label>
              </Group>

              <Group title="Spacing">
                <div className="row" style={{ gap: "var(--space-3)" }}>
                  <label className="s06__field">
                    <span className="t-label c-muted">Top padding</span>
                    <input
                      type="number"
                      className="s06__input t-body"
                      value={fields.top}
                      onChange={(e) => updateField("top", e.target.value)}
                    />
                  </label>
                  <label className="s06__field">
                    <span className="t-label c-muted">Bottom padding</span>
                    <input
                      type="number"
                      className="s06__input t-body"
                      value={fields.bottom}
                      onChange={(e) => updateField("bottom", e.target.value)}
                    />
                  </label>
                </div>
              </Group>

              <Group title="Background">
                <div className="row" style={{ gap: "var(--space-2)" }}>
                  {["warm", "white", "custom"].map((b) => (
                    <button
                      key={b}
                      className={`s06__swatch ${fields.bg === b ? "is-active" : ""}`}
                      onClick={() => updateField("bg", b)}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </Group>
            </div>
          ) : (
            <div className="s06__ai">
              <p className="t-small c-muted" style={{ padding: "var(--space-5) var(--space-5) 0" }}>
                Editing <strong className="c-ink">{selected.label.split(" — ")[0]}</strong>
              </p>
              <div className="s06__ai-hint">
                Describe a change and it will apply to the selected section.
              </div>
            </div>
          )}

          <div className="spacer" />
          <div className="s06__prompt-row">
            <input
              className="s06__prompt t-body"
              placeholder="Ask Arch to refine your layout..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitAI()}
            />
            <button className="s06__prompt-send" onClick={submitAI} aria-label="Send">
              <SendIcon />
            </button>
          </div>
        </div>
      }
    >
      {review && (
        <ChangeReviewModal
          request={review.request}
          changes={review.changes}
          onCancel={() => setReview(null)}
          onApply={handleApply}
        />
      )}
      {conflict && (
        <ConflictModal
          userVersion={conflict.userVersion}
          aiVersion={conflict.aiVersion}
          onCancel={() => setConflict(null)}
          onKeepMine={() => {
            setConflict(null);
            setToast("Kept your version");
          }}
          onUseAI={() => {
            setConflict(null);
            setToast("Applied suggested version");
          }}
          onReviewChanges={() => setConflict(null)}
        />
      )}
      {toast && (
        <div className="s06__toast-host">
          <Toast message={toast} onUndo={() => setToast(null)} onClose={() => setToast(null)} />
        </div>
      )}
    </EditorShell>
  );
}

function SendIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M2 7.5L13 2.5L8 13.5L6.5 8.5L2 7.5Z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.5 8.5L13 2.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Group({ title, children }) {
  return (
    <div className="s06__group">
      <span className="t-label c-muted">{title}</span>
      <div className="s06__group-body">{children}</div>
    </div>
  );
}
