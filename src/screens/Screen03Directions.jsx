import { useState } from "react";
import Button from "../components/Button.jsx";
import "./Screen03Directions.css";

const DIRECTIONS = [
  {
    key: "editorial",
    title: "Editorial",
    desc: "Immersive imagery, narrative storytelling, sophisticated typography.",
    tint: "#efe6dd",
    layout: "editorial",
  },
  {
    key: "product",
    title: "Product-first",
    desc: "Structured grid, faster product discovery, optimized purchase path.",
    tint: "#e7ece7",
    recommended: true,
    layout: "grid",
  },
  {
    key: "warm",
    title: "Warm & Handcrafted",
    desc: "Rich textures, human storytelling, approachable warmth.",
    tint: "#f6e3d6",
    layout: "story",
  },
];

/** Screen 03 — Directions (spec §03) */
export default function Screen03Directions({ onUseDirection }) {
  const [selected, setSelected] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const regenerate = () => {
    setLoading(true);
    setSelected(null);
    setTimeout(() => setLoading(false), 1100);
  };

  return (
    <div className="s03">
      <div>
        <span className="t-label c-muted">STEP 3 OF 4</span>
        <h1 className="t-h1 c-ink" style={{ marginTop: 6 }}>
          Website Directions
        </h1>
        <p className="t-body c-muted" style={{ marginTop: 6, maxWidth: 520 }}>
          Based on your input, here are three curated approaches for your brand.
        </p>
      </div>

      <div className="s03__row">
        {loading
          ? [0, 1, 2].map((i) => <div className="s03__skeleton" key={i} />)
          : DIRECTIONS.map((d) => (
              <div
                key={d.key}
                role="button"
                tabIndex={0}
                className={`s03__card ${selected === d.key ? "is-selected" : ""} ${
                  d.recommended ? "is-recommended" : ""
                }`}
                onClick={() => setSelected(d.key)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected(d.key)}
              >
                {d.recommended && <span className="s03__badge t-label">Recommended</span>}
                <div className="s03__thumb" style={{ background: d.tint }}>
                  <ThumbLayout layout={d.layout} />
                </div>
                <div className="s03__card-body">
                  <span className="t-body c-ink" style={{ fontWeight: 500 }}>
                    {d.title}
                  </span>
                  <span className="t-small c-muted">{d.desc}</span>
                  <div className="row" style={{ gap: "var(--space-3)", marginTop: "var(--space-3)" }}>
                    <button
                      type="button"
                      className="s03__preview-link t-small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreview(d);
                      }}
                    >
                      Preview
                    </button>
                    {selected === d.key && (
                      <>
                        <span className="spacer" />
                        <button
                          type="button"
                          className="s03__use t-button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUseDirection(d);
                          }}
                        >
                          Use this direction →
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
      </div>

      <div className="row s03__bottom">
        <button type="button" className="s03__util t-small" onClick={regenerate}>
          Generate new ideas
        </button>
        <button type="button" className="s03__util t-small">
          Refine preferences
        </button>
      </div>

      {preview && (
        <div className="s03__overlay enter-fade" onClick={() => setPreview(null)}>
          <div className="s03__overlay-card enter" onClick={(e) => e.stopPropagation()}>
            <div className="s03__thumb" style={{ background: preview.tint, height: 320 }}>
              <ThumbLayout layout={preview.layout} large />
            </div>
            <div style={{ padding: "var(--space-6)" }}>
              <h3 className="t-h2 c-ink">{preview.title}</h3>
              <p className="t-body c-muted" style={{ marginTop: 8 }}>
                {preview.desc}
              </p>
              <div className="row" style={{ gap: "var(--space-3)", marginTop: "var(--space-5)" }}>
                <Button
                  variant="primary"
                  onClick={() => {
                    setSelected(preview.key);
                    setPreview(null);
                  }}
                >
                  Select this direction
                </Button>
                <Button variant="secondary" onClick={() => setPreview(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Abstract layout-wireframe preview so each direction reads as a distinct
 * composition rather than an interchangeable placeholder. */
function ThumbLayout({ layout, large = false }) {
  const ink = "rgba(32, 37, 43, 0.18)";
  const inkSoft = "rgba(32, 37, 43, 0.09)";
  const surface = "rgba(255, 255, 255, 0.75)";

  if (layout === "editorial") {
    return (
      <div className="s03__wire s03__wire--editorial">
        <div className="s03__wire-bar" style={{ width: "38%", background: ink }} />
        <div className="s03__wire-hero" style={{ background: surface }} />
        <div className="s03__wire-row">
          <div className="s03__wire-line" style={{ width: "70%", background: ink }} />
          <div className="s03__wire-line" style={{ width: "45%", background: inkSoft }} />
        </div>
      </div>
    );
  }
  if (layout === "grid") {
    return (
      <div className="s03__wire s03__wire--grid">
        <div className="s03__wire-bar" style={{ width: "30%", background: ink }} />
        <div className="s03__wire-grid">
          {[0, 1, 2, large ? 3 : null].filter((v) => v !== null).map((i) => (
            <div className="s03__wire-tile" key={i} style={{ background: surface }} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="s03__wire s03__wire--story">
      <div className="s03__wire-line" style={{ width: "55%", margin: "0 auto", background: ink }} />
      <div className="s03__wire-hero s03__wire-hero--round" style={{ background: surface }} />
      <div className="s03__wire-line" style={{ width: "40%", margin: "0 auto", background: inkSoft }} />
    </div>
  );
}
