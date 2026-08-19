import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./FigmaBottomBar.css";

const TOOLS = [
  { key: "select", label: "Select", Icon: SelectIcon, chevron: true },
  { key: "frame", label: "Frame", Icon: FrameIcon, chevron: true },
  { key: "shape", label: "Shape", Icon: ShapeIcon, chevron: true },
  { key: "pen", label: "Pen", Icon: PenIcon, chevron: true },
  { key: "text", label: "Text", Icon: TextToolIcon, chevron: true },
  { key: "comment", label: "Comment", Icon: CommentIcon },
  { key: "more", label: "More tools", Icon: MoreIcon },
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
    // Attaching from Design mode surfaces the attachment in the AI chat,
    // since that's the only surface with room to show it.
    if (!isAi && onModeChange) onModeChange("ai");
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
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf,.doc,.docx"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      {/*
        __inner is ALWAYS the same <div>, never swapped for a different tag
        across modes — only its modifier class + height change, and those
        are transitioned in CSS. That's what makes the mode switch read as
        one continuous interaction (height easing, icons cross-fading) instead
        of the whole bar unmounting and replaying its entrance animation
        ("refreshing"), which is what happened when this was a form/div swap.
        Only the innermost content (figma-bar__content) actually
        mounts/unmounts per mode, so just that piece gets a quick fade-in.
      */}
      <div className={`figma-sticky-bar__inner figma-sticky-bar__inner--${isAi ? "ai" : "tools"} enter`}>
        {isAi ? (
          <form className="figma-bar__content figma-bar__content--ai" onSubmit={handlePromptSubmit}>
            {/* Row 1 — chat input + send share the same lane while the prompt
                is a single line; the toggle stays isolated in row 2 so its
                position never shifts. */}
            <div className="figma-bar__chat-area">
              <input
                type="text"
                className="figma-bar__chat-input"
                placeholder="Ask Arch to tweak layout, colors, copy…"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="submit"
                className="figma-bar__icon-btn figma-bar__send-btn"
                disabled={!promptText.trim()}
                title="Send"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>

            {/* Row 2 — attach (left) · toggle (right) */}
            <div className="figma-bar__row2">
              <div className="figma-bar__row2-left">
                <button
                  type="button"
                  className="figma-bar__icon-btn figma-bar__tool-btn"
                  onClick={handleAttachClick}
                  title="Add an image or document"
                  aria-label="Attach"
                >
                  <PlusIcon />
                </button>
                {attachedName && (
                  <span className="figma-bar__attachment-chip" title={attachedName}>
                    {attachedName}
                  </span>
                )}
              </div>

              <div className="figma-bar__row2-right">
                <ModeToggle mode={mode} onModeChange={onModeChange} />
              </div>
            </div>
          </form>
        ) : (
          <div className="figma-bar__content figma-bar__content--tools">
            {/* One continuous Figma-style tool row — attach (+) sits in the
                same leftmost position AI mode's attach button holds, using
                the exact same icon-button token, then the rest matches the
                reference toolbar (icon + dropdown chevron per tool, comment
                + more at the end, no separators between them). */}
            <div className="figma-bar__tools">
              <button
                type="button"
                className="figma-bar__icon-btn figma-bar__tool-btn"
                onClick={handleAttachClick}
                title="Add an image or document"
                aria-label="Attach"
              >
                <PlusIcon />
              </button>
              {TOOLS.map(({ key, label, Icon, chevron }) => (
                <button
                  key={key}
                  type="button"
                  className={`figma-bar__icon-btn figma-bar__tool-btn ${activeTool === key ? "is-active" : ""}`}
                  onClick={() => onToolChange && onToolChange(key)}
                  title={label}
                  aria-label={label}
                >
                  <Icon />
                  {chevron && <ChevronDownIcon />}
                </button>
              ))}
            </div>

            <div className="figma-bar__divider-v" />
            <ModeToggle mode={mode} onModeChange={onModeChange} />
          </div>
        )}
      </div>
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
        <span>Design</span>
      </button>
      <button
        type="button"
        className={`figma-bar__mode-btn ${mode === "ai" ? "is-active" : ""}`}
        onClick={() => onModeChange && onModeChange("ai")}
        title="AI chat assistant"
      >
        <span>AI</span>
      </button>
    </div>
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
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-4.5 7.4 8.5 8.5 0 0 1-8.9-.4L3 21l1.9-4.6a8.38 8.38 0 0 1-.9-3.9 8.5 8.5 0 0 1 8.5-8.5h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="7" cy="7" r="2" />
      <circle cx="17" cy="7" r="2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 10 10" fill="none" className="figma-bar__tool-chevron">
      <path d="M2.5 4L5 6.5L7.5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
