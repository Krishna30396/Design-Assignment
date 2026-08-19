import { useEffect, useState } from "react";
import Button from "../components/Button.jsx";
import "./Screen02Understanding.css";

const SUMMARY = [
  {
    key: "type",
    label: "Business Type",
    value: "Premium Artisanal Goods",
    desc: "Craftsmanship & luxury heritage products.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=400&auto=format&fit=crop",
  },
  {
    key: "audience",
    label: "Target Audience",
    value: "Design Connoisseurs",
    desc: "Discerning buyers seeking quality & story.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400&auto=format&fit=crop",
  },
  {
    key: "goal",
    label: "Primary Goal",
    value: "Story Discovery",
    desc: "Build emotional bond before purchase.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=400&auto=format&fit=crop",
  },
  {
    key: "direction",
    label: "Brand Aesthetic",
    value: "Tactile Elegance",
    desc: "Warm atelier feel with rich editorial textures.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=400&auto=format&fit=crop",
  },
];

/** Screen 02 — AI Understanding (spec §02) */
export default function Screen02Understanding({ onLooksRight, onChangeSomething }) {
  const [typed, setTyped] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTyped(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="s02">
      <div className="s02__header">
        <h1 className="s02__heading">
          Here is what I <em>understand</em>
        </h1>
        <p className="s02__body">
          Your brand thrives on craftsmanship and story. Positioning your site around visual narrative and tactile elegance creates instant emotional resonance with your audience.
        </p>
      </div>

      <div className="s02__slideshow-wrap">
        <div className="s02__slideshow">
          {SUMMARY.map((s, i) => (
            <div
              className={`s02__card ${typed ? "enter" : ""}`}
              key={s.key}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="s02__card-img-wrap">
                <img src={s.image} alt={s.label} className="s02__card-img" />
              </div>
              <div className="s02__card-content">
                <span className="s02__card-label">{s.label}</span>
                <span className="s02__card-value">{s.value}</span>
                <p className="s02__card-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="s02__actions">
        <Button variant="secondary" onClick={onChangeSomething}>
          Change something
        </Button>
        <Button variant="primary" onClick={onLooksRight}>
          Looks right let's build
        </Button>
      </div>
    </div>
  );
}
