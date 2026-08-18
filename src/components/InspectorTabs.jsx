import "./InspectorTabs.css";

/**
 * Inspector Tabs — 40px tab row; Manual / Assist (spec §07)
 * Reused verbatim across editor screens 06/07.
 */
export default function InspectorTabs({ active, onChange }) {
  return (
    <div className="insp-tabs" role="tablist">
      {["manual", "ai"].map((key) => (
        <button
          key={key}
          role="tab"
          aria-selected={active === key}
          className={`insp-tabs__tab t-button ${active === key ? "is-active" : ""}`}
          onClick={() => onChange(key)}
        >
          {key === "manual" ? "Manual" : "Assist"}
        </button>
      ))}
    </div>
  );
}
