import { useState } from "react";
import "./FigmaManualInspector.css";

// Plain-English labels instead of internal field names — and covers more
// than the hero-style fields (eyebrow/title/body) so sections like the
// Navigation bar or Footer, which carry their own field set, aren't left
// with an empty Overview.
const CONTENT_FIELDS = [
  { key: "eyebrow", label: "Small Label" },
  { key: "title", label: "Headline" },
  { key: "body", label: "Paragraph", multiline: true },
  { key: "quote", label: "Quote", multiline: true },
  { key: "author", label: "Quote Author" },
  { key: "cta", label: "Button Text" },
  { key: "logo", label: "Logo Text" },
  { key: "announcement", label: "Announcement Bar" },
  { key: "brandName", label: "Brand Name" },
  { key: "tagline", label: "Tagline" },
  { key: "copyright", label: "Copyright Text" },
  { key: "privacy", label: "Privacy Note" },
];

export default function FigmaManualInspector({
  selectedSection,
  onUpdateSection,
  onEditField,
}) {
  const [expandedKey, setExpandedKey] = useState(null); // which Overview field is expanded for editing
  const [activePane, setActivePane] = useState("overview"); // "overview" | "specs" — only one shown at a time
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
        {/* Overview and Specs are tabs, not a split pane — only one shows
            its content at a time. Overview sits on the left, Specs on the
            right, matching where the two labels used to sit. */}
        <div className="figma-insp__pane-tabs">
          <button
            type="button"
            className={`figma-insp__pane-tab ${activePane === "overview" ? "is-active" : ""}`}
            onClick={() => setActivePane("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            className={`figma-insp__pane-tab ${activePane === "specs" ? "is-active" : ""}`}
            onClick={() => setActivePane("specs")}
          >
            Specs
          </button>
        </div>

        {activePane === "overview" && (
          <div className="figma-insp__pane figma-insp__pane--overview">
            {selectedSection && onEditField ? (
              <>
                {/* Section: Alignment */}
                <div className="figma-insp__group">
                  <span className="figma-insp__eyebrow">Section</span>
                  <span className="figma-insp__item-label">Alignment</span>
                  <div className="figma-insp__align-bar">
                    {["left", "center", "right"].map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={`figma-insp__align-btn ${fields.align === a ? "is-active" : ""}`}
                        onClick={() => update("align", a)}
                        title={`Align ${a}`}
                      >
                        <AlignIcon variant={a} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content fields — always-visible preview boxes (not a
                    collapsed accordion), each with a pencil to enter edit
                    mode. Same onEditField write path as canvas double-click,
                    so this and the canvas never drift out of sync. */}
                {CONTENT_FIELDS.some(({ key }) => selectedSection[key] !== undefined) && (
                  <div className="figma-insp__group">
                    <span className="figma-insp__eyebrow">Typography</span>
                    {CONTENT_FIELDS.filter(({ key }) => selectedSection[key] !== undefined).map(({ key, label, multiline }) => {
                      const isOpen = expandedKey === key;
                      return (
                        <div className="figma-insp__field" key={key}>
                          <div className="figma-insp__field-head">
                            <span className="figma-insp__item-label">{label}</span>
                            <button
                              type="button"
                              className="figma-insp__pencil-btn"
                              onClick={() => setExpandedKey(isOpen ? null : key)}
                              title={isOpen ? "Done editing" : `Edit ${label}`}
                              aria-label={isOpen ? "Done editing" : `Edit ${label}`}
                            >
                              <PencilIcon />
                            </button>
                          </div>
                          {isOpen ? (
                            multiline ? (
                              <textarea
                                className="figma-insp__field-input figma-insp__textarea"
                                value={selectedSection[key]}
                                onChange={(e) => onEditField(key, e.target.value)}
                                autoFocus
                                onBlur={() => setExpandedKey(null)}
                              />
                            ) : (
                              <input
                                className="figma-insp__field-input"
                                value={selectedSection[key]}
                                onChange={(e) => onEditField(key, e.target.value)}
                                autoFocus
                                onBlur={() => setExpandedKey(null)}
                              />
                            )
                          ) : (
                            <button type="button" className="figma-insp__field-preview" onClick={() => setExpandedKey(key)}>
                              {selectedSection[key] || <em>Empty — click to add</em>}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Spacing */}
                <div className="figma-insp__group">
                  <span className="figma-insp__eyebrow">Spacing</span>
                  <div className="figma-insp__slider-row">
                    <span className="figma-insp__item-label">Top Padding</span>
                    <span className="figma-insp__slider-value">{fields.topPad}px</span>
                  </div>
                  <input
                    type="range"
                    className="figma-insp__slider"
                    min="0"
                    max="160"
                    value={fields.topPad}
                    onChange={(e) => update("topPad", Number(e.target.value))}
                  />
                  <div className="figma-insp__slider-row" style={{ marginTop: 10 }}>
                    <span className="figma-insp__item-label">Bottom Padding</span>
                    <span className="figma-insp__slider-value">{fields.bottomPad}px</span>
                  </div>
                  <input
                    type="range"
                    className="figma-insp__slider"
                    min="0"
                    max="160"
                    value={fields.bottomPad}
                    onChange={(e) => update("bottomPad", Number(e.target.value))}
                  />
                </div>

                {/* Background */}
                <div className="figma-insp__group">
                  <span className="figma-insp__eyebrow">Background</span>
                  <div className="row" style={{ gap: 8 }}>
                    <div className="figma-insp__color-swatch" style={{ background: fields.bgColor }} />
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
              </>
            ) : (
              <p className="figma-insp__empty">Select a section on the canvas to see its content here.</p>
            )}
          </div>
        )}

        {activePane === "specs" && (
          <div className="figma-insp__pane figma-insp__pane--specs">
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
        )}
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

function AlignIcon({ variant }) {
  const lines = {
    left: [10, 7, 9],
    center: [10, 6, 8],
    right: [10, 7, 9],
  }[variant];
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
      {lines.map((w, i) => {
        const x = variant === "left" ? 1 : variant === "right" ? 15 - w : (16 - w) / 2;
        return <rect key={i} x={x} y={2 + i * 4} width={w} height="1.6" rx="0.8" fill="currentColor" />;
      })}
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  );
}
