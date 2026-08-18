import "./ChoiceCard.css";

/**
 * Choice Card — used for onboarding goals + creative directions.
 * States: Default / Hover / Selected / Recommended / Disabled (spec §07)
 */
export default function ChoiceCard({
  icon,
  title,
  description,
  selected = false,
  recommended = false,
  disabled = false,
  onClick,
  className = "",
}) {
  return (
    <button
      type="button"
      className={`choice-card ${selected ? "is-selected" : ""} ${
        recommended ? "is-recommended" : ""
      } ${className}`}
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
    >
      {recommended && (
        <span className="choice-card__badge t-label">Recommended</span>
      )}
      <div className="row" style={{ gap: "var(--space-3)", alignItems: "flex-start" }}>
        {icon && <span className="choice-card__icon">{icon}</span>}
        <div className="stack" style={{ gap: "2px", textAlign: "left" }}>
          <span className="t-body c-ink" style={{ fontWeight: 500 }}>
            {title}
          </span>
          {description && (
            <span className="t-small c-muted">{description}</span>
          )}
        </div>
        <span className="spacer" />
        {selected && (
          <svg
            className="choice-card__check"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <circle cx="9" cy="9" r="9" fill="var(--color-coral)" />
            <path
              d="M5.5 9.2L7.7 11.4L12.5 6.6"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </button>
  );
}
