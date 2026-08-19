import { useState } from "react";
import "./FigmaManualInspector.css";

const CONTENT_FIELDS = [
  { key: "eyebrow", label: "Eyebrow" },
  { key: "title", label: "Title" },
  { key: "body", label: "Body", multiline: true },
  { key: "quote", label: "Quote", multiline: true },
  { key: "author", label: "Author" },
];

export default function FigmaManualInspector({
  selectedSection,
  onUpdateSection,
  onEditField,
}) {
  const [activeTab, setActiveTab] = useState("design"); // design | prototype | inspect
  const [fields, setFields] = useState({
    width: "1440",
    height: "480",
    topPad: selectedSection?.paddingTop || 64,
    bottomPad: selectedSection?.paddingBottom || 64,
    gap: 24,
    fontFamily: "Instrument Serif",
    fontWeight: "400",
    fontSize: 32,
    lineHeight: 40,
    textColor: "#20252b",
    bgColor: selectedSection?.bg || "#faf6f2",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4d9d0",
    shadow: "subtle",
    align: "left",
  });

  const update = (key, val) => {
    const next = { ...fields, [key]: val };
    setFields(next);
    if (onUpdateSection) onUpdateSection(next);
  };

  const title = selectedSection?.label || "Hero Section";

  return (
    <div className="figma-insp">
      {/* Top Header Tabs: Design / Prototype */}
      <div className="figma-insp__top-tabs">
        <button
          type="button"
          className={`figma-insp__top-tab ${activeTab === "design" ? "is-active" : ""}`}
          onClick={() => setActiveTab("design")}
        >
          Design
        </button>
        <button
          type="button"
          className={`figma-insp__top-tab ${activeTab === "prototype" ? "is-active" : ""}`}
          onClick={() => setActiveTab("prototype")}
        >
          Prototype
        </button>
        <button
          type="button"
          className={`figma-insp__top-tab ${activeTab === "inspect" ? "is-active" : ""}`}
          onClick={() => setActiveTab("inspect")}
        >
          Inspect
        </button>
      </div>

      {/* Layer Badge Header */}
      <div className="figma-insp__header">
        <div className="row" style={{ gap: 8 }}>
          <FrameLayerIcon />
          <span className="figma-insp__title" title={title}>
            {title}
          </span>
        </div>
        <div className="row" style={{ gap: 4 }}>
          <button type="button" className="figma-insp__icon-btn" title="Toggle Lock">
            🔒
          </button>
          <button type="button" className="figma-insp__icon-btn" title="Toggle Eye">
            👁️
          </button>
        </div>
      </div>

      <div className="figma-insp__scroll">
        {/* Content — real, live-bound copy for the selected section. Same
            state as double-click-to-edit on the canvas, so editing here
            or there stays in sync. */}
        {selectedSection && onEditField && (
          <div className="figma-insp__group">
            <span className="figma-insp__label">Content</span>
            {CONTENT_FIELDS.filter(({ key }) => selectedSection[key] !== undefined).map(({ key, label, multiline }) => (
              <div className="figma-insp__input-box" key={key} style={{ alignItems: multiline ? "flex-start" : "center", marginTop: 8 }}>
                <span className="figma-insp__tag">{label}</span>
                {multiline ? (
                  <textarea
                    className="figma-insp__input figma-insp__textarea"
                    value={selectedSection[key]}
                    onChange={(e) => onEditField(key, e.target.value)}
                  />
                ) : (
                  <input
                    className="figma-insp__input"
                    value={selectedSection[key]}
                    onChange={(e) => onEditField(key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Section 1: Alignment */}
        <div className="figma-insp__group">
          <div className="figma-insp__align-bar">
            {["left", "center", "right", "top", "middle", "bottom"].map((a) => (
              <button
                key={a}
                type="button"
                className={`figma-insp__align-btn ${fields.align === a ? "is-active" : ""}`}
                onClick={() => update("align", a)}
                title={`Align ${a}`}
              >
                {a === "left" && "├"}
                {a === "center" && "┼"}
                {a === "right" && "┤"}
                {a === "top" && "┬"}
                {a === "middle" && "╪"}
                {a === "bottom" && "┴"}
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Position & Dimensions (W, H, X, Y) */}
        <div className="figma-insp__group">
          <span className="figma-insp__label">Frame & Bounds</span>
          <div className="figma-insp__grid-2x2">
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">W</span>
              <input
                className="figma-insp__input"
                value={fields.width}
                onChange={(e) => update("width", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">H</span>
              <input
                className="figma-insp__input"
                value={fields.height}
                onChange={(e) => update("height", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">X</span>
              <input className="figma-insp__input" defaultValue="0" />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">Y</span>
              <input className="figma-insp__input" defaultValue="120" />
            </div>
          </div>
        </div>

        {/* Section 3: Auto Layout / Spacing */}
        <div className="figma-insp__group">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="figma-insp__label">Auto Layout</span>
            <span className="figma-insp__badge">Vertical</span>
          </div>
          <div className="figma-insp__grid-2x2" style={{ marginTop: 8 }}>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">↕ Top</span>
              <input
                className="figma-insp__input"
                value={fields.topPad}
                onChange={(e) => update("topPad", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">↕ Btm</span>
              <input
                className="figma-insp__input"
                value={fields.bottomPad}
                onChange={(e) => update("bottomPad", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">Gap</span>
              <input
                className="figma-insp__input"
                value={fields.gap}
                onChange={(e) => update("gap", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">Radius</span>
              <input
                className="figma-insp__input"
                value={fields.borderRadius}
                onChange={(e) => update("borderRadius", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Section 4: Typography */}
        <div className="figma-insp__group">
          <span className="figma-insp__label">Typography</span>
          <select
            className="figma-insp__select"
            value={fields.fontFamily}
            onChange={(e) => update("fontFamily", e.target.value)}
          >
            <option value="Instrument Serif">Instrument Serif (Editorial)</option>
            <option value="Inter">Inter (Sans UI)</option>
            <option value="Georgia">Georgia (Classic)</option>
          </select>
          <div className="figma-insp__grid-2x2" style={{ marginTop: 8 }}>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">Size</span>
              <input
                className="figma-insp__input"
                value={fields.fontSize}
                onChange={(e) => update("fontSize", e.target.value)}
              />
            </div>
            <div className="figma-insp__input-box">
              <span className="figma-insp__tag">LH</span>
              <input
                className="figma-insp__input"
                value={fields.lineHeight}
                onChange={(e) => update("lineHeight", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Section 5: Fill / Background */}
        <div className="figma-insp__group">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="figma-insp__label">Fill</span>
            <span className="figma-insp__tag">100%</span>
          </div>
          <div className="row" style={{ gap: 8, marginTop: 8 }}>
            <div
              className="figma-insp__color-swatch"
              style={{ background: fields.bgColor }}
            />
            <input
              className="figma-insp__input"
              value={fields.bgColor}
              onChange={(e) => update("bgColor", e.target.value)}
              style={{ flex: 1 }}
            />
          </div>
          <div className="row" style={{ gap: 6, marginTop: 8 }}>
            {["#fff7f0", "#ffffff", "#20252b", "#f06a4a", "#eee0d0"].map((hex) => (
              <button
                key={hex}
                type="button"
                className="figma-insp__palette-chip"
                style={{ background: hex }}
                onClick={() => update("bgColor", hex)}
                title={hex}
              />
            ))}
          </div>
        </div>

        {/* Section 6: Effects */}
        <div className="figma-insp__group">
          <span className="figma-insp__label">Effects</span>
          <select
            className="figma-insp__select"
            value={fields.shadow}
            onChange={(e) => update("shadow", e.target.value)}
          >
            <option value="none">None</option>
            <option value="subtle">Subtle Card Shadow</option>
            <option value="modal">Elevated Modal Elevation</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function FrameLayerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
