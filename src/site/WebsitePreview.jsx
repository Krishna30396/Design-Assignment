import { useEffect, useRef } from "react";
import WebsiteSection from "./WebsiteSections.jsx";
import SectionToolbar from "../components/SectionToolbar.jsx";
import "./WebsitePreview.css";

/**
 * Renders a full template as the "generated website" living inside the
 * editor canvas. Handles section selection (coral outline + floating
 * toolbar, spec §17), rationale-anchor highlighting (spec §16), and an
 * AI-affected highlight used by the change-review / conflict flows.
 */
export default function WebsitePreview({
  template,
  selectedId,
  onSelect,
  highlightId, // rationale hover / AI-affected pulse
  onAI,
  onDuplicate,
  onDelete,
  onEditField,
  scrollToId,
  scale = 1,
  interactive = true,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!scrollToId || !containerRef.current) return;
    const el = containerRef.current.querySelector(`[data-section-id="${scrollToId}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [scrollToId]);

  return (
    <div
      className="site-preview"
      ref={containerRef}
      style={{
        "--brand-bg": template.brand.bg,
        "--brand-surface": template.brand.surface,
        "--brand-ink": template.brand.ink,
        "--brand-muted": template.brand.muted,
        "--brand-accent": template.brand.accent,
        "--brand-accentSoft": template.brand.accentSoft,
        "--brand-font": template.brand.font,
        "--brand-font-ui": template.brand.fontUi,
        // Richer optional token set (fashion/editorial templates) — falls
        // back to the core tokens above so templates that don't define
        // them still render correctly.
        "--brand-bg-secondary": template.brand.bgSecondary || template.brand.accentSoft,
        "--brand-bg-dark": template.brand.bgDark || template.brand.ink,
        "--brand-text-inverse": template.brand.textInverse || template.brand.surface,
        "--brand-text-muted": template.brand.textMuted || template.brand.muted,
        "--brand-accent-hover": template.brand.accentHover || template.brand.accent,
        "--brand-sale": template.brand.sale || template.brand.accent,
        "--brand-success": template.brand.success || template.brand.accent,
        "--brand-border": template.brand.border || template.brand.accentSoft,
        "--brand-bg-accent": template.brand.bgAccent || template.brand.ink,
        "--brand-focus-ring": template.brand.focusRing || template.brand.accent,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: "top center",
      }}
    >
      {template.sections.map((def) => {
        const isSelected = interactive && selectedId === def.id;
        const isHighlighted = highlightId === def.id;
        return (
          <div
            key={def.id}
            data-section-id={def.id}
            className={`site-preview__sec ${isSelected ? "is-selected" : ""} ${
              isHighlighted ? "is-highlighted" : ""
            }`}
            onClick={interactive ? () => onSelect && onSelect(def.id) : undefined}
          >
            {isSelected && (
              <div className="site-preview__toolbar-slot">
                <SectionToolbar
                  label={def.label.split(" — ")[0].toUpperCase()}
                  onAI={() => onAI && onAI(def.id)}
                  onDuplicate={() => onDuplicate && onDuplicate(def.id)}
                  onDelete={() => onDelete && onDelete(def.id)}
                />
              </div>
            )}
            <WebsiteSection
              def={def}
              interactive={interactive}
              onEditField={onEditField ? (field, value) => onEditField(def.id, field, value) : undefined}
            />
          </div>
        );
      })}
    </div>
  );
}
