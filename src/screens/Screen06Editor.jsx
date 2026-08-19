import { useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import FigmaManualInspector from "../components/FigmaManualInspector.jsx";
import AIChatInspector from "../components/AIChatInspector.jsx";
import FigmaBottomBar from "../components/FigmaBottomBar.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import ConflictModal from "../components/ConflictModal.jsx";
import Toast from "../components/Toast.jsx";
import "./Screen06Editor.css";

/**
 * Screen 06 (Hybrid Editor) —
 * FigmaBottomBar portals itself into document.body (see FigmaBottomBar.jsx),
 * so it stays perfectly centered on the real viewport regardless of the
 * .stage zoom transform or whether the inspector panel is open.
 */
export default function Screen06Editor({ template, brandName, onGoResponsive, onPublish }) {
  const [selectedId, setSelectedId] = useState("hero");
  const [tab, setTab] = useState("ai"); // "manual" | "ai"
  const [zoom, setZoom] = useState(100);
  const [activeTool, setActiveTool] = useState("select");
  const [review, setReview] = useState(null);
  const [conflict, setConflict] = useState(null);
  const [toast, setToast] = useState(null);

  // Local editable copy of the template's sections — on-canvas double-click
  // edits and inspector-panel edits both write through here, so the two
  // surfaces (canvas + panel) always show the same live content.
  const [sections, setSections] = useState(template.sections);
  const handleEditField = (sectionId, field, value) => {
    setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, [field]: value } : s)));
  };

  // Right tab panel starts collapsed
  const [inspectorCollapsed, setInspectorCollapsed] = useState(true);

  const [chatMessages, setChatMessages] = useState([
    {
      id: "m1",
      sender: "ai",
      text: "Hello! I'm Arch, your AI Design Partner. I've analyzed your brand vision and generated your first draft.",
      time: "12:45 PM",
    },
    {
      id: "m2",
      sender: "ai",
      text: "Here are some quick AI suggestions to refine your site:",
      time: "12:45 PM",
      chips: [
        "Make hero darker",
        "Increase product spacing",
        "Change brand colors to warm terracotta",
        "Add testimonial section",
      ],
    },
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const selected = sections.find((s) => s.id === selectedId);

  const handleSendPrompt = (promptText) => {
    if (!promptText.trim()) return;
    setInspectorCollapsed(false);
    setTab("ai");

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: promptText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);
    setToast(`Processing: "${promptText}"`);

    setTimeout(() => {
      setIsAiTyping(false);
      const aiResponse = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: `Got it! I've updated ${brandName || "your site"} based on "${promptText}". Live changes applied to canvas.`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        actionPill: "Changes Applied Live",
        chips: [
          "Undo last change",
          "Try warmer accent color",
          "Add FAQ section",
        ],
      };
      setChatMessages((prev) => [...prev, aiResponse]);
      setToast(`Applied AI command: "${promptText}"`);
    }, 900);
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
    <>
      <EditorShell
        projectName={brandName}
        railActive="sections"
        inspectorCollapsed={inspectorCollapsed}
        onToggleInspector={() => setInspectorCollapsed(!inspectorCollapsed)}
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
                template={{ ...template, sections }}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onEditField={handleEditField}
                onAI={(id) => {
                  setSelectedId(id);
                  setInspectorCollapsed(false);
                  setTab("ai");
                }}
              />
            </div>
          </div>
        }
        onPreview={onGoResponsive}
        onPublish={onPublish}
        inspector={
          <div className="s06__inspector">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: '1px solid var(--color-line)' }}>
              <span className="t-small c-ink" style={{ fontWeight: 600 }}>
                {tab === "manual" ? "Manual Inspector" : "AI Assistant & History"}
              </span>
              <button
                onClick={() => setInspectorCollapsed(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: 4 }}
              >
                <span className="t-small">Close panel</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
            {tab === "manual" ? (
              <FigmaManualInspector
                selectedSection={selected}
                onUpdateSection={() => setToast("Updated design layer")}
                onEditField={(field, value) => handleEditField(selectedId, field, value)}
              />
            ) : (
              <AIChatInspector
                messages={chatMessages}
                isTyping={isAiTyping}
                onSendPrompt={handleSendPrompt}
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

      <FigmaBottomBar
        mode={tab}
        onModeChange={(newMode) => {
          setTab(newMode);
          setInspectorCollapsed(false);
        }}
        onSendPrompt={handleSendPrompt}
        activeTool={activeTool}
        onToolChange={setActiveTool}
        zoom={zoom}
        onZoomChange={setZoom}
        onUndo={() => setToast("Undo")}
        onRedo={() => setToast("Redo")}
      />
    </>
  );
}
