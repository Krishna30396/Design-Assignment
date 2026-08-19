import { useEffect, useRef } from "react";
import SectionPreview from "./SectionPreview.jsx";
import "./AIChatInspector.css";

export default function AIChatInspector({
  messages = [],
  isTyping = false,
  isOnline = true,
  onSendPrompt,
  onOpenProposal,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="ai-chat">
      {/* AI Assistant Chat Feed Header */}
      <div className="ai-chat__header">
        <div className="row" style={{ gap: 10 }}>
          <div className="ai-chat__avatar">A</div>
          <div>
            <div className="ai-chat__title">Arch AI Log & Activity</div>
            <div className="ai-chat__status">
              <span className="ai-chat__status-dot" /> Live Conversation Feed
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages Stream (Conversation History) */}
      <div className="ai-chat__stream">
        {!isOnline && (
          <div className="ai-chat__offline">
            <OfflineIllustration />
            <div className="ai-chat__offline-title">You're offline</div>
            <div className="ai-chat__offline-sub">
              Arch can't respond right now, but nothing is lost — your progress is saved locally.
            </div>
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`ai-chat__msg ${msg.sender === "user" ? "is-user" : "is-ai"} ${msg.error ? "is-error" : ""}`}
          >
            {msg.sender === "ai" && (
              <div className={`ai-chat__msg-avatar ${msg.error ? "ai-chat__msg-avatar--error" : ""}`}>
                {msg.error ? <WarningIcon /> : "A"}
              </div>
            )}
            <div className={`ai-chat__msg-bubble ${msg.error ? "ai-chat__msg-bubble--error" : ""}`}>
              <div className="ai-chat__msg-text">{msg.text}</div>
              {msg.error && msg.retryPrompt && (
                <button
                  type="button"
                  className="ai-chat__retry-btn"
                  onClick={() => onSendPrompt && onSendPrompt(msg.retryPrompt)}
                >
                  ↻ Try again
                </button>
              )}
              {msg.beforeAfter && (
                <div className="ai-chat__ba">
                  <div className="ai-chat__ba-block">
                    <span className="ai-chat__ba-label">Before</span>
                    {msg.beforeAfter.beforeImage ? (
                      <img className="ai-chat__ba-shot" src={msg.beforeAfter.beforeImage} alt="Section before" />
                    ) : (
                      <SectionPreview content={msg.beforeAfter.before} compact />
                    )}
                  </div>
                  <div className="ai-chat__ba-block">
                    <span className="ai-chat__ba-label ai-chat__ba-label--after">After</span>
                    {msg.beforeAfter.afterImage ? (
                      <div className="ai-chat__ba-shot-wrap">
                        <img className="ai-chat__ba-shot ai-chat__ba-shot--changed" src={msg.beforeAfter.afterImage} alt="Section after" />
                        <span className="ai-chat__ba-shot-badge">Changed</span>
                      </div>
                    ) : (
                      <SectionPreview
                        content={msg.beforeAfter.after}
                        changedKeys={msg.beforeAfter.changedKeys}
                        variant="after"
                        compact
                      />
                    )}
                  </div>
                </div>
              )}
              {msg.actionPill && (
                <div className="ai-chat__action-pill">
                  ✓ {msg.actionPill}
                </div>
              )}
              {msg.proposal && (
                <button
                  type="button"
                  className="ai-chat__proposal-card"
                  onClick={() => onOpenProposal && onOpenProposal(msg.proposal)}
                >
                  <span className="ai-chat__proposal-icon">🖼</span>
                  <span className="stack" style={{ gap: 1, flex: 1, minWidth: 0, textAlign: "left" }}>
                    <span className="ai-chat__proposal-title">View proposed look</span>
                    <span className="ai-chat__proposal-sub">{msg.proposal.sectionLabel}</span>
                  </span>
                  <span className="ai-chat__proposal-arrow">→</span>
                </button>
              )}
              {msg.chips && (
                <div className="ai-chat__chips">
                  {msg.chips.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="ai-chat__chip"
                      onClick={() => onSendPrompt && onSendPrompt(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
              <span className="ai-chat__msg-time">{msg.time}</span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="ai-chat__msg is-ai">
            <div className="ai-chat__msg-avatar">A</div>
            <div className="ai-chat__msg-bubble ai-chat__typing">
              <span className="ai-chat__typing-label">Arch is thinking</span>
              <span className="ai-chat__dot" />
              <span className="ai-chat__dot" />
              <span className="ai-chat__dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Footer Note */}
      <div className="ai-chat__feed-footer">
        <span className="t-small c-muted">
          💬 Type your prompt into the bottom floating toolbar to refine layout.
        </span>
      </div>
    </div>
  );
}

function OfflineIllustration() {
  return (
    <svg width="52" height="40" viewBox="0 0 52 40" fill="none">
      <path
        d="M14 28a9 9 0 0 1 1.2-17.9A12 12 0 0 1 38 13a8 8 0 0 1-1 16H14z"
        fill="var(--color-ai-tint)"
        stroke="var(--color-coral-ring)"
        strokeWidth="1.5"
      />
      <line x1="6" y1="6" x2="46" y2="34" stroke="var(--color-coral)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
