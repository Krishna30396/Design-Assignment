import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ConflictModal from "../components/ConflictModal.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen10Recovery.css";

/** Screen 10 — Conflict / Recovery (spec §10), reached standalone here to
 * demonstrate the recovery path independent of the 06 AI-assist trigger. */
export default function Screen10Recovery({ template, brandName, onBackToEditor }) {
  const [mode, setMode] = useState("conflict"); // conflict | review | resolved
  const [toast, setToast] = useState(null);

  return (
    <EditorShell
      projectName={brandName}
      railActive="sections"
      canvas={<WebsitePreview template={template} interactive={false} highlightId="hero" />}
      inspectorCollapsed
      onToggleInspector={() => {}}
      inspector={<div />}
    >
      {mode === "conflict" && (
        <ConflictModal
          userVersion="Hero top padding 64px (your edit)"
          aiVersion="Hero top padding 120px (suggested)"
          onCancel={onBackToEditor}
          onKeepMine={() => {
            setToast("Kept your version — suggested change discarded");
            setMode("resolved");
          }}
          onUseAI={() => {
            setToast("Applied suggested version");
            setMode("resolved");
          }}
          onReviewChanges={() => setMode("review")}
        />
      )}

      {mode === "review" && (
        <ChangeReviewModal
          request="Make the hero feel more spacious"
          changes={[
            { id: "c1", location: "Hero", after: "Top padding 120px", before: "Your edit: 64px", conflict: true },
          ]}
          onCancel={() => setMode("conflict")}
          onApply={() => {
            setToast("Applied suggested version");
            setMode("resolved");
          }}
        />
      )}

      {toast && (
        <div className="s10__toast-host">
          <Toast message={toast} onClose={() => setToast(null)} onUndo={onBackToEditor} />
        </div>
      )}
    </EditorShell>
  );
}
