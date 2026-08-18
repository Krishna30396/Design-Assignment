import { useEffect, useState } from "react";
import Button from "../components/Button.jsx";
import "./Screen02Understanding.css";

const SUMMARY = [
  { key: "type", label: "Business Type", value: "Premium Handmade Candles" },
  { key: "audience", label: "Target Audience", value: "Home Décor & Gift Buyers" },
  { key: "goal", label: "Primary Goal", value: "Product discovery" },
  { key: "direction", label: "Brand Direction", value: "Premium / Warm / Handcrafted" },
];

/** Screen 02 — AI Understanding (spec §02) */
export default function Screen02Understanding({ onLooksRight, onChangeSomething }) {
  const [typed, setTyped] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [values, setValues] = useState(() =>
    Object.fromEntries(SUMMARY.map((s) => [s.key, s.value]))
  );
  const [showWhy, setShowWhy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTyped(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="s02">
      <div className="s02__left">
        <span className="t-label c-coral">ANALYSIS COMPLETE</span>
        <h1 className="s02__heading">
          Here is what I <em>understand</em>
        </h1>
        <p className="t-body c-muted s02__body">
          Based on our conversation, I've synthesized your requirements into a starting strategy
          for your new website.
        </p>

        <div
          className={`s02__reco ${typed ? "enter" : ""}`}
          onMouseEnter={() => setShowWhy(true)}
          onMouseLeave={() => setShowWhy(false)}
        >
          <span className="t-label c-coral">RECOMMENDATION</span>
          <p className="t-body-lg c-ink" style={{ marginTop: "var(--space-2)" }}>
            I'd build the site around product discovery, craftsmanship, and trust.
          </p>
          {showWhy && (
            <p className="t-small c-muted enter-fade" style={{ marginTop: "var(--space-2)" }}>
              Your descriptions leaned heavily on materials and process — that usually converts
              best with a discovery-first layout and visible trust signals near purchase intent.
            </p>
          )}

          <div className="row" style={{ gap: "var(--space-3)", marginTop: "var(--space-5)" }}>
            <Button variant="primary" onClick={onLooksRight}>
              Looks right — let's build
            </Button>
            <Button variant="secondary" onClick={onChangeSomething}>
              Change something
            </Button>
          </div>
        </div>
      </div>

      <div className="s02__right">
        {SUMMARY.map((s, i) => (
          <div
            className={`s02__card ${typed ? "enter" : ""}`}
            key={s.key}
            style={{ animationDelay: `${i * 70}ms`, marginTop: i === 0 ? 0 : `${-4 + (i % 2) * 20}px` }}
            onClick={() => setEditingKey(s.key)}
          >
            <span className="t-label c-muted">{s.label}</span>
            {editingKey === s.key ? (
              <input
                autoFocus
                className="s02__edit-input t-body-lg"
                value={values[s.key]}
                onChange={(e) => setValues((v) => ({ ...v, [s.key]: e.target.value }))}
                onBlur={() => setEditingKey(null)}
                onKeyDown={(e) => e.key === "Enter" && setEditingKey(null)}
              />
            ) : (
              <span className="t-body-lg c-ink">{values[s.key]}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
