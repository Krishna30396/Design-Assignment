import { useState } from "react";
import Button from "../components/Button.jsx";
import "./Screen03Directions.css";

const DIRECTIONS = [
  {
    key: "editorial",
    title: "Editorial",
    desc: "Immersive imagery, narrative storytelling, sophisticated typography.",
    tint: "#f8fafc",
    layout: "editorial",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
  },
  {
    key: "product",
    title: "Product-first",
    desc: "Structured grid, faster product discovery, optimized purchase path.",
    tint: "#f1f5f9",
    recommended: true,
    layout: "grid",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=600&auto=format&fit=crop",
  },
  {
    key: "warm",
    title: "Warm & Handcrafted",
    desc: "Rich textures, human storytelling, approachable warmth.",
    tint: "#fef3c7",
    layout: "story",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop",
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
                  <ThumbLayout direction={d} />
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
              <ThumbLayout direction={preview} large />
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

function ThumbLayout({ direction, large = false }) {
  if (!direction) return null;
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", borderRadius: 4 }}>
      <img
        src={direction.image}
        alt={direction.title}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 60%)",
          display: "flex",
          alignItems: "flex-end",
          padding: 12,
          color: "#ffffff",
          fontWeight: 600,
          fontSize: large ? 16 : 12,
        }}
      >
        {direction.title}
      </div>
    </div>
  );
}
