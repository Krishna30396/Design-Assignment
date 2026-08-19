import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./FigmaBottomBar.css";

const TOOLS = [
  { key: "select", label: "Select", Icon: SelectIcon },
  { key: "frame", label: "Frame", Icon: FrameIcon },
  { key: "shape", label: "Shape", Icon: ShapeIcon },
  { key: "text", label: "Text", Icon: TextToolIcon },
];

/**
 * FigmaBottomBar — Claude-style unified bottom bar.
 * mode "ai"     → full chat bar: row 1 input, row 2 [+ attach] / [toggle][send].
 * mode "manual" → single-line Figma-style tool row: tools, undo/redo, zoom,
 *                 and the Design/AI toggle.
 *
 * Both modes share the exact same outer width (see figma-sticky-bar's width
 * rule in the CSS) — only the bar's height/content differs — so toggling
 * modes never shrinks or grows the bar itself.
 *
 * Rendered via a portal into document.body so position:fixed centers on the
 * real viewport — an ancestor (.stage) applies a CSS transform for zoom,
 * which would otherwise silently become this bar's containing block and
 * break centering / make it shift when the inspector panel opens.
 */
export default function FigmaBottomBar({
  mode = "manual",
  onModeChange,
  onSendPrompt,
  onAttach,
  activeTool = "select",
  onToolChange,
  zoom = 100,
  onZoomChange,
  onUndo,
  onRedo,
}) {
  const [promptText, setPromptText] = useState("");
  const [attachedName, setAttachedName] = useState(null);
  const fileInputRef = useRef(null);

  const handlePromptSubmit = (e) => {
    if (e) e.preventDefault();
    if (!promptText.trim()) return;
    if (onSendPrompt) onSendPrompt(promptText);
    setPromptText("");
    setAttachedName(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handlePromptSubmit();
    }
  };

  const handleAttachClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachedName(file.name);
    if (onAttach) onAttach(file);
    e.target.value = "";
  };

  const isAi = mode === "ai";

  const bar = (
    // NOTE: the entrance animation lives on __inner, not this wrapper — the
    // wrapper's own transform:translateX(-50%) does the centering, and an
    // `enter` animation here would keyframe `transform` and wipe that out
    // once it finishes (ending at transform: none), pulling the bar off-center.
    //
    // Width is capped with clamp(), sized off --inspector-w (the panel's
    // OPEN width) rather than the panel's live state, so the bar structurally
    // can never reach under the inspector at any viewport size, whether the
    // panel is open, collapsed, or mid-transition.
    <div className="figma-sticky-bar">
      {isAi ? (
        <form className="figma-sticky-bar__inner figma-sticky-bar__inner--ai enter" onSubmit={handlePromptSubmit}>
          {/* Row 1 — full-width chat input */}
          <div className="figma-bar__chat-area">
            <input
              type="text"
              className="figma-bar__chat-input"
              placeholder="Ask Arch to tweak layout, colors, copy…"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* Row 2 — attach (left) · toggle + send (right) */}
          <div className="figma-bar__row2">
            <div className="figma-bar__row2-left">
              <button
                type="button"
                className="figma-bar__attach-btn"
                onClick={handleAttachClick}
                title="Add an image or document"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              {attachedName && (
                <span className="figma-bar__attachment-chip" title={attachedName}>
                  {attachedName}
                </span>
              )}
            </div>

            <div className="figma-bar__row2-right">
              <ModeToggle mode={mode} onModeChange={onModeChange} />
              <button
                type="submit"
                className="figma-bar__send-btn"
                disabled={!promptText.trim()}
                title="Send"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="figma-sticky-bar__inner figma-sticky-bar__inner--tools enter">
          <div className="figma-bar__tools">
            {TOOLS.map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                className={`figma-bar__tool-btn ${activeTool === key ? "is-active" : ""}`}
                onClick={() => onToolChange && onToolChange(key)}
                title={label}
                aria-label={label}
              >
                <Icon />
              </button>
            ))}
          </div>

          <div className="figma-bar__divider-v" />

          <div className="figma-bar__tools">
            <button type="button" className="figma-bar__tool-btn" onClick={() => onUndo && onUndo()} title="Undo" aria-label="Undo">
              <UndoIcon />
            </button>
            <button type="button" className="figma-bar__tool-btn" onClick={() => onRedo && onRedo()} title="Redo" aria-label="Redo">
              <RedoIcon />
            </button>
          </div>

          <div className="figma-bar__divider-v" />

          <div className="figma-bar__zoom">
            <button
              type="button"
              className="figma-bar__zoom-btn"
              onClick={() => onZoomChange && onZoomChange(Math.max(25, zoom - 10))}
              title="Zoom out"
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="figma-bar__zoom-value">{zoom}%</span>
            <button
              type="button"
              className="figma-bar__zoom-btn"
              onClick={() => onZoomChange && onZoomChange(Math.min(200, zoom + 10))}
              title="Zoom in"
              aria-label="Zoom in"
            >
              +
            </button>
          </div>

          <div className="figma-bar__divider-v" />
          <ModeToggle mode={mode} onModeChange={onModeChange} />
        </div>
      )}
    </div>
  );

  return createPortal(bar, document.body);
}

function ModeToggle({ mode, onModeChange }) {
  return (
    <div className="figma-bar__mode-toggle">
      <button
        type="button"
        className={`figma-bar__mode-btn ${mode === "manual" ? "is-active" : ""}`}
        onClick={() => onModeChange && onModeChange("manual")}
        title="Design overview & manual inspector"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
        <span>Design</span>
      </button>
      <button
        type="button"
        className={`figma-bar__mode-btn ${mode === "ai" ? "is-active" : ""}`}
        onClick={() => onModeChange && onModeChange("ai")}
        title="AI chat assistant"
      >
        <SparklesIcon />
        <span>AI</span>
      </button>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
      <path d="M7 1L8.2 4.8L12 6L8.2 7.2L7 11L5.8 7.2L2 6L5.8 4.8L7 1Z" fill="currentColor" />
    </svg>
  );
}

function SelectIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 3l15.5 6.7-6.3 1.9-1.9 6.3z" />
    </svg>
  );
}

function FrameIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

function TextToolIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 5h16M12 5v14" />
    </svg>
  );
}

function ShapeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="11" height="11" rx="2" />
      <circle cx="17" cy="17" r="4" />
    </svg>
  );
}

function UndoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h9a5 5 0 0 1 0 10h-2" />
      <polyline points="8 5 4 10 8 15" />
    </svg>
  );
}

function RedoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10h-9a5 5 0 0 0 0 10h2" />
      <polyline points="16 5 20 10 16 15" />
    </svg>
  );
}
