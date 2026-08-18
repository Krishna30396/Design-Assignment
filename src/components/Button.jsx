import "./Button.css";

/**
 * Button / Primary, Button / Secondary
 * States: Default / Hover / Pressed / Disabled / Loading (spec §07)
 */
export default function Button({
  variant = "primary", // primary | secondary
  loading = false,
  disabled = false,
  children,
  icon = null,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} t-button ${loading ? "is-loading" : ""} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading && <span className="btn__spinner" aria-hidden="true" />}
      {icon && !loading && <span className="btn__icon">{icon}</span>}
      <span className="btn__label">{children}</span>
    </button>
  );
}
