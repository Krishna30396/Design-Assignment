import "./SectionPreview.css";

// Shared by HistoryDiffModal (Before/After columns) and AIChatInspector
// (inline before/after card in a chat message) — a scaled-down real
// rendering of a section's copy, not a label/value form.
const PREVIEW_ORDER = ["eyebrow", "title", "quote", "author", "body", "cta"];

export default function SectionPreview({ content, changedKeys = [], variant, compact = false }) {
  const fieldClass = (key) => `section-preview__field ${changedKeys.includes(key) ? "is-changed" : ""}`;
  const classes = ["section-preview"];
  if (variant === "after") classes.push("section-preview--after");
  if (compact) classes.push("section-preview--compact");

  return (
    <div className={classes.join(" ")}>
      {PREVIEW_ORDER.filter((key) => content[key]).map((key) => {
        if (key === "eyebrow") return <span key={key} className={`section-preview__eyebrow ${fieldClass(key)}`}>{content[key]}</span>;
        if (key === "title") return <h4 key={key} className={`section-preview__title ${fieldClass(key)}`}>{content[key]}</h4>;
        if (key === "quote") return <p key={key} className={`section-preview__quote ${fieldClass(key)}`}>&ldquo;{content[key]}&rdquo;</p>;
        if (key === "author") return <span key={key} className={`section-preview__author ${fieldClass(key)}`}>{content[key]}</span>;
        if (key === "body") return <p key={key} className={`section-preview__body ${fieldClass(key)}`}>{content[key]}</p>;
        return <span key={key} className={`section-preview__cta ${fieldClass(key)}`}>{content[key]}</span>;
      })}
    </div>
  );
}
