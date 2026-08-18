import { useState } from "react";
import "./AISuggestionCard.css";

/**
 * AI / Suggestion — peach-tint surface, left coral indicator.
 * States: Collapsed / Expanded / Accepted / Rejected (spec §07)
 * Never mimics an error message.
 */
export default function AISuggestionCard({
  title,
  body,
  expandable = false,
  defaultExpanded = false,
  status = null, // null | 'accepted' | 'rejected'
  onAccept,
  onReject,
  actionsLabel = ["Apply", "Dismiss"],
  className = "",
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div
      className={`ai-card ${status ? `is-${status}` : ""} ${className}`}
    >
      <div className="ai-card__rail" aria-hidden="true" />
      <div className="ai-card__body">
        <div className="row" style={{ gap: "var(--space-2)" }}>
          <span className="t-label c-coral" style={{ letterSpacing: "0.08em" }}>
            SUGGESTION
          </span>
          <span className="spacer" />
          {status === "accepted" && (
            <span className="t-small ai-card__status">Applied</span>
          )}
          {status === "rejected" && (
            <span className="t-small ai-card__status">Dismissed</span>
          )}
        </div>

        <p className="t-body c-ink" style={{ marginTop: "var(--space-2)" }}>
          {title}
        </p>

        {body && (expanded || !expandable) && (
          <p className="t-small c-muted enter-fade" style={{ marginTop: "4px" }}>
            {body}
          </p>
        )}

        {!status && (
          <div className="row" style={{ gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
            {expandable && (
              <button
                type="button"
                className="ai-card__link t-small"
                onClick={() => setExpanded((e) => !e)}
              >
                {expanded ? "Show less" : "Why this recommendation?"}
              </button>
            )}
            <span className="spacer" />
            {onReject && (
              <button type="button" className="ai-card__ghost t-button" onClick={onReject}>
                {actionsLabel[1]}
              </button>
            )}
            {onAccept && (
              <button type="button" className="ai-card__accept t-button" onClick={onAccept}>
                {actionsLabel[0]}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function AIIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path
        d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z"
        fill="var(--color-coral)"
      />
    </svg>
  );
}
