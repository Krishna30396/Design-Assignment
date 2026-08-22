import { useEffect, useRef, useState } from "react";
import "./Screen01Introduction.css";

const TEXTAREA_MAX_HEIGHT = 100;

/**
 * Screen 01 — Warm Studio Landing & Onboarding
 * Adheres to Warm Studio orange/coral & canvas design system.
 * Replaced emojis with SVG icons, removed 'no templates needed' badge & down arrow mark,
 * with Generate and Refine controls directly below the title.
 */
export default function Screen01Introduction({ onContinue }) {
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const textareaRef = useRef(null);

  const canContinue = text.trim().length >= 4;

  // Auto-grow with the wrapped text instead of clipping it — normal document
  // flow, so the row's top stays put and this pushes its bottom (and
  // whatever follows) downward, capped at TEXTAREA_MAX_HEIGHT before it
  // scrolls internally.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, TEXTAREA_MAX_HEIGHT)}px`;
  }, [text]);

  const handleGenerate = () => {
    if (!canContinue) {
      setTouched(true);
      return;
    }
    onContinue({
      businessDescription: text || "Custom Business Website",
      goal: "general",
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
          <span className="s01-warm__brand-title">Arch</span>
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
          Build a <em>website</em> from one sentence.
        </h1>
        <p className="s01-warm__subtitle">
          Describe your business in a sentence. We'll generate a complete, ready-to-launch website.
        </p>

        {/* Input box (textarea + Refine) with Generate outside it, same line.
            Normal document flow: the row's top stays put and the textarea
            grows downward as text wraps, capped at TEXTAREA_MAX_HEIGHT
            before it scrolls internally. */}
        <div className="s01-warm__input-row">
          <div className={`s01-warm__input-box ${touched && !canContinue ? "error" : ""}`}>
            <textarea
              ref={textareaRef}
              className="s01-warm__textarea"
              rows="1"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (touched) setTouched(false);
              }}
              onKeyDown={handleKeyDown}
              placeholder="I run a bakery and want to take orders online…"
            />
            <button
              type="button"
              className="s01-warm__refine-btn"
              onClick={handleRefine}
              title="Refine prompt"
            >
              <span>Refine</span>
            </button>
          </div>
          <button
            type="button"
            className="s01-warm__generate-btn"
            onClick={handleGenerate}
          >
            <span>Generate</span>
            <span className="s01-warm__btn-arrow">→</span>
          </button>
        </div>

        {touched && !canContinue && (
          <p className="s01-warm__error-msg">Please describe your business to continue.</p>
        )}
      </main>

      {/* Bottom flow strip — product-specific instead of generic proof points */}
      <footer className="s01-warm__footer">
        <p className="s01-warm__flow">Describe → Generate → Edit → Publish</p>
      </footer>
    </div>
  );
}
