import { useState } from "react";
import "./Screen01Introduction.css";

function CameraIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function UtensilsIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
      <path d="M15 2v18" />
      <path d="M5 2v8c0 1.5 1 3 3 3s3-1.5 3-3V2" />
      <path d="M8 13v9" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function ScissorsIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 6.5h11M6.5 17.5h11M2 12h20M4 9v6M20 9v6M7 7.5v9M17 7.5v9" />
    </svg>
  );
}

const CATEGORIES = [
  { key: "photographer", icon: <CameraIcon />, label: "Photographer", text: "I am a photographer looking to showcase my portfolio and book clients." },
  { key: "restaurant", icon: <UtensilsIcon />, label: "Restaurant", text: "I run a restaurant and want to share menus and take reservations." },
  { key: "freelancer", icon: <BriefcaseIcon />, label: "Freelancer", text: "I am a freelancer offering professional design and strategy services." },
  { key: "salon", icon: <ScissorsIcon />, label: "Salon", text: "I own a salon and want clients to easily view services and book appointments." },
  { key: "trainer", icon: <DumbbellIcon />, label: "Trainer", text: "I am a personal trainer offering online fitness coaching and class passes." },
];

/**
 * Screen 01 — Warm Studio Landing & Onboarding
 * Adheres to Warm Studio orange/coral & canvas design system.
 * Replaced emojis with SVG icons, removed 'no templates needed' badge & down arrow mark,
 * with Generate and Refine controls directly below the title.
 */
export default function Screen01Introduction({ onContinue }) {
  const [text, setText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [touched, setTouched] = useState(false);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat.key);
    setText(cat.text);
  };

  const canContinue = text.trim().length >= 4 || selectedCategory;

  const handleGenerate = () => {
    if (!canContinue) {
      setTouched(true);
      return;
    }
    onContinue({
      businessDescription: text || "Custom Business Website",
      goal: selectedCategory || "general",
    });
  };

  const handleRefine = () => {
    if (!text) {
      setText("Refine: Artisanal brand with high-contrast typography and clear call-to-action.");
    } else if (!text.includes("Refined")) {
      setText((prev) => `${prev.trim()} (Refined: Artisanal brand with high-contrast typography)`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="s01-warm">
      {/* Top Header Navigation */}
      <header className="s01-warm__header">
        <div className="s01-warm__brand">
          <div className="s01-warm__logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <span className="s01-warm__brand-title">Warm Studio</span>
        </div>
        <nav className="s01-warm__nav">
          <a href="#examples" className="s01-warm__nav-link" onClick={(e) => e.preventDefault()}>Examples</a>
          <a href="#pricing" className="s01-warm__nav-link" onClick={(e) => e.preventDefault()}>Pricing</a>
          <a href="#login" className="s01-warm__nav-link" onClick={(e) => e.preventDefault()}>Log in</a>
        </nav>
      </header>

      {/* Main Hero Content Container — Perfectly Centered */}
      <main className="s01-warm__hero enter">
        {/* Hero Heading & Subtitle */}
        <h1 className="s01-warm__heading">
          What are you building?
        </h1>
        <p className="s01-warm__subtitle">
          Describe your business in a sentence. We'll generate a complete, ready-to-launch website.
        </p>

        {/* Integrated Input + Generate & Refine CTAs Below Title */}
        <div className={`s01-warm__input-box ${touched && !canContinue ? "error" : ""}`}>
          <textarea
            className="s01-warm__textarea"
            rows="2"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (touched) setTouched(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="I run a bakery and want to take orders online…"
          />
          <div className="s01-warm__btn-group">
            <button
              type="button"
              className="s01-warm__refine-btn"
              onClick={handleRefine}
              title="Refine prompt"
            >
              <span>Refine ✨</span>
            </button>
            <button
              type="button"
              className="s01-warm__generate-btn"
              onClick={handleGenerate}
            >
              <span>Generate</span>
              <span className="s01-warm__btn-arrow">→</span>
            </button>
          </div>
        </div>

        {touched && !canContinue && (
          <p className="s01-warm__error-msg">Please describe your business or select a category below.</p>
        )}

        {/* Category Pills arranged in 2 centered rows with SVG icons */}
        <div className="s01-warm__categories">
          <div className="s01-warm__cat-row">
            {CATEGORIES.slice(0, 3).map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`s01-warm__cat-pill ${selectedCategory === cat.key ? "active" : ""}`}
                onClick={() => handleCategoryClick(cat)}
              >
                <span className="s01-warm__cat-icon">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
          <div className="s01-warm__cat-row">
            {CATEGORIES.slice(3, 5).map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`s01-warm__cat-pill ${selectedCategory === cat.key ? "active" : ""}`}
                onClick={() => handleCategoryClick(cat)}
              >
                <span className="s01-warm__cat-icon">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Feature Proof Bar without down arrow */}
      <footer className="s01-warm__footer">
        <div className="s01-warm__feature-item">
          <span className="s01-warm__feature-icon">🕒</span>
          <span>2 min build</span>
        </div>
        <div className="s01-warm__feature-item">
          <span className="s01-warm__feature-icon">📱</span>
          <span>Mobile-ready</span>
        </div>
        <div className="s01-warm__feature-item">
          <span className="s01-warm__feature-icon">🔄</span>
          <span>Edit anytime</span>
        </div>
        <div className="s01-warm__feature-item">
          <span className="s01-warm__feature-icon">🔒</span>
          <span>Free to start</span>
        </div>
      </footer>
    </div>
  );
}
