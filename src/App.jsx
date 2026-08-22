import { useRef, useState } from "react";
import useStageScale from "./hooks/useStageScale.js";
import Screen01Introduction from "./screens/Screen01Introduction.jsx";
import Screen02Understanding from "./screens/Screen02Understanding.jsx";
import Screen03Directions from "./screens/Screen03Directions.jsx";
import Screen04Generating from "./screens/Screen04Generating.jsx";
import Screen05FirstDraft from "./screens/Screen05FirstDraft.jsx";
import Screen06Editor from "./screens/Screen06Editor.jsx";
import Screen09Responsive from "./screens/Screen09Responsive.jsx";
import WebsitePreview from "./site/WebsitePreview.jsx";
import { templates } from "./site/templates.js";
import "./App.css";

export default function App() {
  const { wrapRef, scale } = useStageScale();
  const [route, setRoute] = useState("intro");
  const [phase, setPhase] = useState("in"); // "in" | "out"
  const [templateKey, setTemplateKey] = useState("templateA");
  const [history, setHistory] = useState([]);
  // The live, edited section content at the moment Publish was clicked —
  // Screen06Editor keeps its own working `sections` state, so without this
  // the published view would fall back to the unedited template.
  const [publishedSections, setPublishedSections] = useState(null);
  const pendingRoute = useRef(null);
  const swapTimer = useRef(null);

  const template = templates[templateKey] || templates.templateA;
  const brandName = template.name.split(" — ")[0];

  const goto = (next) => {
    // Guards against a transition already in flight — without this, a second
    // goto/goBack fired inside the 150ms fade overwrites `pendingRoute` and
    // clears `swapTimer`, so the first click's destination is silently
    // dropped (feels like "the first back-press did nothing").
    if (next === route || phase === "out") return;
    setHistory((prev) => [...prev, route]);
    pendingRoute.current = next;
    setPhase("out");
    clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setRoute(pendingRoute.current);
      pendingRoute.current = null;
      setPhase("in");
    }, 150);
  };

  const handlePublish = (liveSections) => {
    if (liveSections) setPublishedSections(liveSections);
    goto("published");
  };

  const goBack = () => {
    if (history.length === 0 || phase === "out") return;
    const prevRoute = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    
    pendingRoute.current = prevRoute;
    setPhase("out");
    clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setRoute(pendingRoute.current);
      pendingRoute.current = null;
      setPhase("in");
    }, 150);
  };

  if (route === "published") {
    return (
      <PublishedScreen
        template={{ ...template, sections: publishedSections || template.sections }}
        brand={brandName}
        onBack={() => {
          setPublishedSections(null);
          goto("editor");
        }}
      />
    );
  }

  return (
    <div className="app-root">
      {history.length > 0 && (
        <button 
          onClick={goBack}
          style={{
            position: 'absolute',
            top: 12,
            left: 16,
            zIndex: 9999,
            background: 'transparent',
            border: 'none',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-muted)'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-ink)'; e.currentTarget.style.background = 'var(--color-sand)'; e.currentTarget.style.borderRadius = '8px'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-muted)'; e.currentTarget.style.background = 'transparent'; }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
      )}
      <div className="stage-wrap" ref={wrapRef}>
        <div className="stage" style={{ transform: `scale(${scale})` }}>
          <div className={`stage__screen stage__screen--${phase}`}>
            {route === "intro" && (
              <Screen01Introduction onContinue={() => goto("understanding")} />
            )}

            {route === "understanding" && (
              <Screen02Understanding
                onLooksRight={() => goto("directions")}
                onChangeSomething={() => goto("intro")}
              />
            )}

            {route === "directions" && (
              <Screen03Directions
                onUseDirection={(d) => {
                  if (d && d.key) {
                    if (d.key === "editorial") setTemplateKey("templateA");
                    else if (d.key === "warm") setTemplateKey("templateB");
                    else if (d.key === "product") setTemplateKey("templateD");
                    else setTemplateKey("templateC");
                  }
                  goto("generating");
                }}
              />
            )}

            {route === "generating" && (
              <Screen04Generating brandName={brandName} onComplete={() => goto("firstDraft")} />
            )}

            {route === "firstDraft" && (
              <Screen05FirstDraft
                template={template}
                brandName={brandName}
                onContinueToEditor={() => goto("editor")}
                onGoResponsive={() => goto("responsive")}
                onPublish={() => handlePublish()}
              />
            )}

            {route === "editor" && (
              <Screen06Editor
                template={template}
                brandName={brandName}
                onGoResponsive={() => goto("responsive")}
                onPublish={handlePublish}
              />
            )}

            {route === "responsive" && (
              <Screen09Responsive
                template={template}
                brandName={brandName}
                onBackToEditor={() => goto("editor")}
                onPublish={() => handlePublish()}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// The published view intentionally renders OUTSIDE the app's fixed
// 1440x900 stage (see .stage / .stage-wrap in base.css, both
// overflow:hidden and locked to 100vh) — that frame is sized for the
// editor chrome, not for an actual website, which is taller than one
// viewport once you count hero + content + footer. This is a normal,
// full-height, scrollable page, exactly like a visitor would see it live.
function PublishedScreen({ template, brand, onBack }) {
  return (
    <div className="published-site">
      <div className="published-site__bar">
        <span className="published-site__badge">
          <span className="published-screen__dot" />
          Live
        </span>
        <span className="published-site__name">{brand} is published</span>
        <button type="button" className="published-site__back" onClick={onBack}>
          ← Back to editor
        </button>
      </div>
      <WebsitePreview template={template} interactive={false} />
    </div>
  );
}
