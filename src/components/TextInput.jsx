import "./TextInput.css";
import { AIIcon } from "./AISuggestionCard.jsx";

/**
 * Text Input — 44-48px min height, 8px radius, line border.
 * States: Empty / Focus / Filled / Error / AI-filled (spec §07)
 */
export default function TextInput({
  as = "input", // 'input' | 'textarea'
  value,
  onChange,
  placeholder,
  error = null,
  aiFilled = false,
  rows,
  className = "",
  ...rest
}) {
  const Tag = as;
  return (
    <div className={`ti ${error ? "is-error" : ""} ${aiFilled ? "is-ai" : ""} ${className}`}>
      <Tag
        className={`ti__field t-body ${as === "textarea" ? "ti__field--area" : ""}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={as === "textarea" ? rows || 6 : undefined}
        {...rest}
      />
      {aiFilled && (
        <span className="ti__ai-badge t-small">
          <AIIcon size={11} /> Suggested
        </span>
      )}
      {error && <p className="ti__error t-small">{error}</p>}
    </div>
  );
}
