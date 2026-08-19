import { useEffect, useRef } from "react";
import "./AIChatInspector.css";

export default function AIChatInspector({
  messages = [],
  isTyping = false,
  onSendPrompt,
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
          <div className="ai-chat__avatar">✨</div>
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
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`ai-chat__msg ${msg.sender === "user" ? "is-user" : "is-ai"}`}
          >
            {msg.sender === "ai" && <div className="ai-chat__msg-avatar">✨</div>}
            <div className="ai-chat__msg-bubble">
              <div className="ai-chat__msg-text">{msg.text}</div>
              {msg.actionPill && (
                <div className="ai-chat__action-pill">
                  ✓ {msg.actionPill}
                </div>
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
            <div className="ai-chat__msg-avatar">✨</div>
            <div className="ai-chat__msg-bubble ai-chat__typing">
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
