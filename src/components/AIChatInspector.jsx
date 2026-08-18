import { useState, useRef, useEffect } from "react";
import "./AIChatInspector.css";

const INITIAL_MESSAGES = [
  {
    id: "m1",
    sender: "ai",
    text: "Hello! I'm Arch, your AI Design Assistant. I've analyzed your site structure. How can I help refine your design today?",
    time: "12:45 PM",
  },
  {
    id: "m2",
    sender: "ai",
    text: "You can ask me to tweak typography, rearrange sections, change color themes, or write custom copy.",
    time: "12:45 PM",
    chips: [
      "Make hero darker",
      "Increase product spacing",
      "Change brand colors",
      "Add testimonial section",
    ],
  },
];

export default function AIChatInspector({
  projectName = "your site",
  onApplyPrompt,
}) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (onApplyPrompt) onApplyPrompt(query);

    setTimeout(() => {
      setIsTyping(false);
      const aiResponse = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: `Got it! I've updated ${projectName} based on "${query}". Take a look at the canvas to review the live changes.`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        actionPill: "Changes Applied Live",
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1200);
  };

  return (
    <div className="ai-chat">
      {/* AI Assistant Chat Header */}
      <div className="ai-chat__header">
        <div className="row" style={{ gap: 10 }}>
          <div className="ai-chat__avatar">✨</div>
          <div>
            <div className="ai-chat__title">Arch AI Assistant</div>
            <div className="ai-chat__status">
              <span className="ai-chat__status-dot" /> Online & Ready
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages Stream */}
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
                      onClick={() => handleSend(c)}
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

      {/* Chat Input Bar */}
      <div className="ai-chat__input-bar">
        <textarea
          className="ai-chat__textarea"
          rows={2}
          placeholder="Ask Arch to tweak your site design..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <div className="row" style={{ justifyContent: "space-between", marginTop: 6 }}>
          <span className="ai-chat__hint">Shift + Enter for new line</span>
          <button
            type="button"
            className="ai-chat__send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim()}
          >
            Send ✦
          </button>
        </div>
      </div>
    </div>
  );
}
