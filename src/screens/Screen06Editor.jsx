import { useEffect, useRef, useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import FigmaManualInspector from "../components/FigmaManualInspector.jsx";
import AIChatInspector from "../components/AIChatInspector.jsx";
import FigmaBottomBar from "../components/FigmaBottomBar.jsx";
import WebsitePreview from "../site/WebsitePreview.jsx";
import ChangeReviewModal from "../components/ChangeReviewModal.jsx";
import ConflictModal from "../components/ConflictModal.jsx";
import Toast from "../components/Toast.jsx";
import { captureSection } from "../lib/screenshot.js";
import useOnlineStatus from "../hooks/useOnlineStatus.js";
import "./Screen06Editor.css";

// Text fields a section might carry — mirrors FigmaManualInspector's
// CONTENT_FIELDS, used generically so History Log diffing works for any
// section kind (hero eyebrow/title/body/cta, testimonial quote/author, etc.)
const CONTENT_KEYS = [
  "eyebrow", "title", "body", "quote", "author", "cta",
  "logo", "announcement", "brandName", "tagline", "copyright", "privacy",
];
const pickContent = (section) =>
  Object.fromEntries(CONTENT_KEYS.filter((k) => section[k] !== undefined).map((k) => [k, section[k]]));

// Suggestion chips whose intent is a layout/visual tweak (not just adding
// content) open the wireframe review popup instead of just chatting back.
const LAYOUT_CHIPS = ["Make hero darker", "Increase product spacing", "Try warmer accent color"];

const tighten = (text) => {
  if (!text) return text;
  const firstSentence = text.split(/(?<=[.!?])\s/)[0];
  return firstSentence.length < text.length ? firstSentence : text;
};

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
  const isOnline = useOnlineStatus();
  const [saveStatus, setSaveStatus] = useState("saved"); // "saved" | "saving" — offline overrides this for display

  // Local editable copy of the template's sections — on-canvas double-click
  // edits and inspector-panel edits both write through here, so the two
  // surfaces (canvas + panel) always show the same live content.
  const [sections, setSections] = useState(template.sections);

  // Past Changes (History Log) — real entries pushed from manual edits
  // (debounced) and from AI-applied changes, not mock data.
  const directionName = template.name?.split(" — ")[0] || template.id;

  // The seed entry needs real before/after content — not an empty {} — so
  // opening it (which is the very first thing there is to open in a fresh
  // project) actually shows the visual before/after preview instead of the
  // "no section content to compare" fallback text.
  const heroSection = template.sections.find((s) => s.id === "hero") || template.sections[0];
  const heroAfter = pickContent(heroSection);
  const heroBefore = Object.fromEntries(
    Object.keys(heroAfter).map((k) => [
      k,
      { eyebrow: "YOUR TAGLINE HERE", title: "Your headline goes here.", body: "Describe what makes your business special.", cta: "Get Started", quote: "What a customer might say.", author: "Customer Name" }[k],
    ])
  );

  const heroChanges = Object.keys(heroAfter)
    .filter((k) => String(heroBefore[k] ?? "") !== String(heroAfter[k] ?? ""))
    .map((k) => ({ field: k.charAt(0).toUpperCase() + k.slice(1), before: String(heroBefore[k] ?? ""), after: String(heroAfter[k] ?? "") }));

  const [history, setHistory] = useState(() => [
    {
      id: "rev-01",
      type: "human",
      // Names the actual generated headline instead of a generic
      // "<brand> layout applied" — specific enough to understand from the
      // list without opening the popup.
      title: heroAfter.title ? `Hero headline set to "${heroAfter.title}"` : `${directionName} layout applied`,
      location: heroSection.label?.split(" — ")[0] || "Hero",
      time: "Just now",
      summary: "Selected initial layout direction and brand tokens.",
      changes: heroChanges,
      beforeContent: heroBefore,
      afterContent: heroAfter,
      beforeImage: null,
      afterImage: null,
      sectionId: heroSection.id,
    },
  ]);
  const sectionSnapshotsRef = useRef(Object.fromEntries(template.sections.map((s) => [s.id, pickContent(s)])));
  const lastEditedSectionRef = useRef(null);
  const commitTimerRef = useRef(null);
  const dirtySectionsRef = useRef(new Set()); // sections mid-edit, waiting on a "before" screenshot
  const sectionShotsRef = useRef({}); // [sectionId] -> the "before" screenshot captured at the start of the current edit burst

  // The seed entry has no real "before" screenshot (nothing was ever
  // rendered in the placeholder state), but it can get a real "after"
  // screenshot of the generated hero once the canvas has actually painted.
  useEffect(() => {
    let cancelled = false;
    captureSection(heroSection.id).then((img) => {
      if (cancelled || !img) return;
      setHistory((h) => h.map((entry) => (entry.id === "rev-01" ? { ...entry, afterImage: img } : entry)));
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Title reads as a plain description of what changed ("Hero title changed")
  // rather than internal jargon — this is what shows in the History Log list
  // and diff popup heading.
  const pushHistoryEntry = (type, sectionId, locationLabel, beforeContent, afterContent, beforeImage = null, afterImage = null) => {
    const changes = Object.keys(afterContent)
      .filter((k) => String(beforeContent[k] ?? "") !== String(afterContent[k] ?? ""))
      .map((k) => ({ field: k.charAt(0).toUpperCase() + k.slice(1), before: String(beforeContent[k] ?? ""), after: String(afterContent[k] ?? "") }));
    if (!changes.length) return;
    const title =
      changes.length === 1
        ? `${locationLabel} ${changes[0].field.toLowerCase()} changed`
        : `${locationLabel} section changed`;
    setHistory((h) => [
      {
        id: `rev-${Date.now()}`,
        type,
        title,
        location: locationLabel,
        time: "Just now",
        summary: type === "ai" ? "AI Assist updated this section." : "Manual edit updated this section.",
        changes,
        beforeContent,
        afterContent,
        beforeImage,
        afterImage,
        sectionId,
      },
      ...h,
    ]);
  };

  const handleEditField = (sectionId, field, value) => {
    setSaveStatus("saving");
    // Capture the "before" screenshot once per edit burst — the very first
    // keystroke after the last commit — since html2canvas clones the DOM
    // synchronously at call time, this reliably grabs the pre-edit state
    // even though the capture itself resolves later.
    if (!dirtySectionsRef.current.has(sectionId)) {
      dirtySectionsRef.current.add(sectionId);
      captureSection(sectionId).then((img) => {
        sectionShotsRef.current[sectionId] = img;
      });
    }

    setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, [field]: value } : s)));
    lastEditedSectionRef.current = sectionId;

    clearTimeout(commitTimerRef.current);
    commitTimerRef.current = setTimeout(() => {
      setSections((current) => {
        const sId = lastEditedSectionRef.current;
        const section = current.find((s) => s.id === sId);
        if (section) {
          const before = sectionSnapshotsRef.current[sId] || pickContent(section);
          const after = pickContent(section);
          const beforeImage = sectionShotsRef.current[sId] || null;
          dirtySectionsRef.current.delete(sId);
          captureSection(sId).then((afterImage) => {
            pushHistoryEntry("human", sId, section.label?.split(" — ")[0] || "Section", before, after, beforeImage, afterImage);
          });
          sectionSnapshotsRef.current[sId] = after;
        }
        return current;
      });
      setSaveStatus("saved");
    }, 900);
  };

  const handleRestore = (revision) => {
    if (!revision.sectionId || !revision.beforeContent) return;
    setSections((prev) => prev.map((s) => (s.id === revision.sectionId ? { ...s, ...revision.beforeContent } : s)));
    sectionSnapshotsRef.current[revision.sectionId] = revision.beforeContent;
    setToast(`Restored version from ${revision.time}`);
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

    // No point pretending to reach Arch when there's no connection — show
    // the error state right away instead of a fake typing indicator that
    // can never resolve.
    if (!isOnline) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          error: true,
          text: "You're offline, so this couldn't be sent to Arch. Your edits so far are still saved locally.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          retryPrompt: promptText,
        },
      ]);
      return;
    }

    setIsAiTyping(true);
    setToast(`Processing: "${promptText}"`);

    // A layout-affecting chip (as opposed to a content-add chip like "Add FAQ
    // section") gets a proposed-solution card instead of just a chat reply —
    // not every message gets one, so it reads as the AI noticing something
    // worth a real review rather than a fixed step in a script. The card is
    // clickable, not auto-opened — the reasoning lands in chat either way,
    // and clicking the card is what surfaces the actual proposed look.
    const opensReview = LAYOUT_CHIPS.includes(promptText);
    const sectionLabel = selected?.label?.split(" — ")[0] || "Section";

    setTimeout(async () => {
      setIsAiTyping(false);

      let aiResponse;
      if (opensReview) {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: `Here's my reasoning: tightening the copy in "${sectionLabel}" will read as more confident and less crowded. Take a look at the proposed look.`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          proposal: {
            request: promptText,
            sectionLabel,
            changes: [
              {
                id: "c1",
                location: sectionLabel,
                after: "Tighten headline & body copy for more contrast",
                sectionId: selectedId,
              },
            ],
          },
        };
      } else {
        // Instead of a generic "applied" badge, actually apply a small edit
        // to the selected section and show the real before/after content
        // right in the chat message — that's the notification the user
        // wants to see for any prompt, not a machine-style status line.
        const section = sections.find((s) => s.id === selectedId);
        let beforeAfter = null;
        if (section) {
          const before = pickContent(section);
          const after = { ...before };
          if (after.title !== undefined) after.title = tighten(before.title);
          if (after.body !== undefined) after.body = tighten(before.body);
          const changedKeys = Object.keys(after).filter((k) => String(before[k] ?? "") !== String(after[k] ?? ""));
          if (changedKeys.length) {
            setSaveStatus("saving");
            const beforeImage = await captureSection(section.id);
            setSections((prev) => prev.map((s) => (s.id === section.id ? { ...s, ...after } : s)));
            sectionSnapshotsRef.current[section.id] = after;
            setSaveStatus("saved");
            // Give React a moment to paint the new content before capturing
            // the "after" shot.
            await new Promise((resolve) => setTimeout(resolve, 60));
            const afterImage = await captureSection(section.id);
            pushHistoryEntry("ai", section.id, sectionLabel, before, after, beforeImage, afterImage);
            beforeAfter = { before, after, changedKeys, beforeImage, afterImage };
          }
        }
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: `Got it! I've updated ${brandName || "your site"} based on "${promptText}".`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          beforeAfter,
          chips: ["Undo last change", "Try warmer accent color", "Add FAQ section"],
        };
      }

      setChatMessages((prev) => [...prev, aiResponse]);
      setToast(opensReview ? null : `Applied AI command: "${promptText}"`);
    }, 900);
  };

  const handleApplyModal = async (applied) => {
    setReview(null);
    if (applied.some((c) => c.conflict)) {
      setConflict({
        userVersion: "Your custom manual edit",
        aiVersion: "AI suggested layout version",
      });
      return;
    }

    const sectionId = applied[0]?.sectionId || selectedId;
    const section = sections.find((s) => s.id === sectionId);
    if (section) {
      const before = pickContent(section);
      const after = { ...before };
      if (after.title !== undefined) after.title = tighten(before.title);
      if (after.body !== undefined) after.body = tighten(before.body);
      setSaveStatus("saving");
      const beforeImage = await captureSection(sectionId);
      setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, ...after } : s)));
      sectionSnapshotsRef.current[sectionId] = after;
      setSaveStatus("saved");
      await new Promise((resolve) => setTimeout(resolve, 60));
      const afterImage = await captureSection(sectionId);
      pushHistoryEntry("ai", sectionId, section.label?.split(" — ")[0] || "Section", before, after, beforeImage, afterImage);
    }
    setToast("Changes applied to canvas");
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
        onPublish={() => onPublish && onPublish(sections)}
        onUndo={() => setToast("Undo")}
        onRedo={() => setToast("Redo")}
        zoom={zoom}
        onZoomChange={setZoom}
        saveStatus={!isOnline ? "offline" : saveStatus}
        history={history}
        onRestore={handleRestore}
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
                isOnline={isOnline}
                onSendPrompt={handleSendPrompt}
                onOpenProposal={(proposal) => setReview(proposal)}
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
      />
    </>
  );
}
