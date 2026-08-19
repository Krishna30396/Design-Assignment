import { useState } from "react";
import TopBar from "../components/shell/TopBar.jsx";
import "./Screen03Directions.css";

const DIRECTIONS = [
  {
    key: "editorial",
    title: "Editorial",
    desc: "Immersive imagery paired with narrative typography. Crafted for brands where visual impact is paramount.",
    recommended: true,
    layout: "editorial",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
    features: [
      "Large, editorial photography",
      "Narrative scrolling story",
      "Artisanal typography"
    ]
  },
  {
    key: "product",
    title: "Product-First",
    desc: "A structured, grid-focused layout built to guide visitors quickly to discovery and purchase intent.",
    recommended: false,
    layout: "grid",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=600&auto=format&fit=crop",
    features: [
      "Structured product grids",
      "High utility & conversion",
      "Prominent search & filters"
    ]
  },
  {
    key: "warm",
    title: "Warm & Handcrafted",
    desc: "Rich textures and organic tones that convey authenticity and personal approachability.",
    recommended: false,
    layout: "story",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop",
    features: [
      "Organic shapes & soft borders",
      "Subtle paper textures",
      "Earthy warm color palette"
    ]
  },
];

/**
 * Screen 03 — Website Directions (Warm Studio Design System)
 * Centered editorial layout, orange/coral theme, zero-scrolling viewport fitting,
 * removed AI recommendation box, and action buttons placed directly below the subhead.
 */
export default function Screen03Directions({ onUseDirection }) {
  const [selectedKey, setSelectedKey] = useState("editorial");

  return (
    <div className="s03-warm-wrapper">
      <TopBar variant="dashboard" />
      <div className="s03-warm">
        {/* Centered Header Area */}
        <div className="s03-warm__header enter">
          <h1 className="s03-warm__title">Website Directions</h1>
          <p className="s03-warm__subtitle">
            Based on your input, here are three curated approaches for your brand. We've highlighted the recommended direction.
          </p>


        </div>

        {/* 3 Direction Cards Grid */}
        <div className="s03-warm__grid enter">
          {DIRECTIONS.map((d) => (
            <div
              key={d.key}
              className={`s03-warm__card ${selectedKey === d.key ? "selected" : ""} ${d.recommended ? "is-recommended" : ""}`}
              onClick={() => setSelectedKey(d.key)}
            >
              <div className="s03-warm__thumb">
                {d.recommended && (
                  <div className="s03-warm__badge">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Recommended
                  </div>
                )}
                <img src={d.image} alt={d.title} />
              </div>
              <div className="s03-warm__card-body">
                <h3 className="s03-warm__card-title">{d.title}</h3>
                <p className="s03-warm__card-desc">{d.desc}</p>
                <ul className="s03-warm__features">
                  {d.features.map((f, i) => (
                    <li key={i} className="s03-warm__feature-item">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="s03-warm__check">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="s03-warm__card-footer">
                  <button
                    type="button"
                    className={`s03-warm__cta-btn ${d.recommended ? "primary" : "secondary"}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onUseDirection(d);
                    }}
                  >
                    <span>Use this direction</span>
                    <span className="s03-warm__cta-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
