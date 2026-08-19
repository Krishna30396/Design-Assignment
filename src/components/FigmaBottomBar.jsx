import { useState } from "react";
import "./FigmaBottomBar.css";

/**
 * FigmaBottomBar — Claude-style unified bottom bar.
 * Always shows: [Chat Input] [Send] | [Manual / AI toggle]
 * The toggle only changes the RIGHT sidebar content, not the bar itself.
 */
export default function FigmaBottomBar({
  mode = "manual",
  onModeChange,
  zoom = 100,
  onZoomChange,
  onUndo,
  onRedo,
  onPreview,
  onPublish,
  activeTool = "select",
  onToolChange,
  onSendPrompt,
}) {
  const [promptText, setPromptText] = useState("");

  const handlePromptSubmit = (e) => {
    if (e) e.preventDefault();
    if (!promptText.trim()) return;
    if (onSendPrompt) onSendPrompt(promptText);
    setPromptText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handlePromptSubmit();
    }
  };

  return (
    <div className="figma-sticky-bar enter">
      <form className="figma-sticky-bar__inner" onSubmit={handlePromptSubmit}>
        {/* Chat Input — always visible, Claude-style */}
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

        {/* Send Button */}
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

        {/* Divider */}
        <div className="figma-bar__divider" />

        {/* Manual / AI Toggle — far right */}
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
      </form>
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
