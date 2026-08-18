import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import InspectorTabs from "../components/InspectorTabs.jsx";
import FigmaManualInspector from "../components/FigmaManualInspector.jsx";
import AIChatInspector from "../components/AIChatInspector.jsx";
import FigmaBottomBar from "../components/FigmaBottomBar.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import ConflictModal from "../components/ConflictModal.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen06Editor.css";

/**
 * Screens 06 (Hybrid Editor) + 07 (Manual Edit) — spec explicitly calls
 * these the same shell with only the inspector context changing.
 * Toggle between Figma-style Manual Design Panel and Conversational AI Chat.
 */
export default function Screen06Editor({ template, brandName, onGoResponsive, onPublish }) {
  const [selectedId, setSelectedId] = useState("hero");
  const [tab, setTab] = useState("manual"); // "manual" | "ai"
  const [zoom, setZoom] = useState(100);
  const [activeTool, setActiveTool] = useState("select");
  const [review, setReview] = useState(null);
  const [conflict, setConflict] = useState(null);
  const [toast, setToast] = useState(null);

  const selected = template.sections.find((s) => s.id === selectedId);

  const handleApplyPrompt = (promptText) => {
    setToast(`Arch applied: "${promptText}"`);
  };

  const handleApplyModal = (applied) => {
    setReview(null);
    if (applied.some((c) => c.conflict)) {
      setConflict({
        userVersion: "Your custom manual edit",
        aiVersion: "AI suggested layout version",
      });
    } else {
      setToast("Changes applied to canvas");
    }
  };

  return (
    <EditorShell
      projectName={brandName}
      railActive="sections"
      canvas={
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <WebsitePreview
            template={template}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAI={(id) => {
              setSelectedId(id);
              setTab("ai");
            }}
          />
          {/* Figma-style Bottom Action Toolbar */}
          <FigmaBottomBar
            mode={tab}
            onModeChange={setTab}
            zoom={zoom}
            onZoomChange={setZoom}
            activeTool={activeTool}
            onToolChange={setActiveTool}
            onUndo={() => setToast("Undo last edit")}
            onRedo={() => setToast("Redo last edit")}
            onPreview={onGoResponsive}
            onPublish={onPublish}
          />
        </div>
      }
      onPreview={onGoResponsive}
      onPublish={onPublish}
      inspector={
        <div className="s06__inspector">
          <InspectorTabs active={tab} onChange={setTab} />

          {tab === "manual" ? (
            <FigmaManualInspector
              selectedSection={selected}
              onUpdateSection={() => setManualDirty(true)}
            />
          ) : (
            <AIChatInspector
              projectName={brandName}
              onApplyPrompt={handleApplyPrompt}
            />
          )}
        </div>
      }
    >
      {review && (
        <ChangeReviewModal
          request={review.request}
          changes={review.changes}
          onCancel={() => setReview(null)}
          onApply={handleApplyModal}
        />
      )}
      {conflict && (
        <ConflictModal
          userVersion={conflict.userVersion}
          aiVersion={conflict.aiVersion}
          onCancel={() => setConflict(null)}
          onKeepMine={() => {
            setConflict(null);
            setToast("Kept your manual version");
          }}
          onUseAI={() => {
            setConflict(null);
            setToast("Applied AI suggested version");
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
