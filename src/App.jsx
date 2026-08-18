import { useRef, useState } from "react";
import useStageScale from "./hooks/useStageScale.js";
import Screen01Introduction from "./screens/Screen01Introduction.jsx";
import Screen02Understanding from "./screens/Screen02Understanding.jsx";
import Screen03Directions from "./screens/Screen03Directions.jsx";
import Screen04Generating from "./screens/Screen04Generating.jsx";
import Screen05FirstDraft from "./screens/Screen05FirstDraft.jsx";
import Screen06Editor from "./screens/Screen06Editor.jsx";
import Screen09Responsive from "./screens/Screen09Responsive.jsx";
import { templates } from "./site/templates.js";
import "./App.css";

export default function App() {
  const { wrapRef, scale } = useStageScale();
  const [route, setRoute] = useState("intro");
  const [phase, setPhase] = useState("in"); // "in" | "out"
  const [templateKey, setTemplateKey] = useState("templateA");
  const pendingRoute = useRef(null);
  const swapTimer = useRef(null);

  const template = templates[templateKey] || templates.templateA;
  const brandName = template.name.split(" — ")[0];

  const goto = (next) => {
    if (next === route) return;
    pendingRoute.current = next;
    setPhase("out");
    clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setRoute(pendingRoute.current);
      pendingRoute.current = null;
      setPhase("in");
    }, 150);
  };

  return (
    <div className="app-root">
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
                    if (d.key === "editorial") setTemplateKey("templateC");
                    else if (d.key === "warm") setTemplateKey("templateB");
                    else setTemplateKey("templateA");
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
                onPublish={() => goto("published")}
              />
            )}

            {route === "editor" && (
              <Screen06Editor
                template={template}
                brandName={brandName}
                onGoResponsive={() => goto("responsive")}
                onPublish={() => goto("published")}
              />
            )}

            {route === "responsive" && (
              <Screen09Responsive
                template={template}
                brandName={brandName}
                onBackToEditor={() => goto("editor")}
                onPublish={() => goto("published")}
              />
            )}

            {route === "published" && (
              <PublishedScreen onBack={() => goto("editor")} brand={brandName} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PublishedScreen({ onBack, brand }) {
  return (
    <div className="published-screen">
      <div className="published-screen__card enter">
        <span className="published-screen__badge">
          <span className="published-screen__dot" />
          <span className="t-label">Live</span>
        </span>
        <h1 className="t-h1 c-ink" style={{ marginTop: "var(--space-4)" }}>
          {brand} is published.
        </h1>
        <p className="t-body c-muted" style={{ marginTop: "var(--space-3)" }}>
          Your site is live. You can keep refining it — every change still goes through the same
          review and undo flow.
        </p>
        <button className="published-screen__btn t-button" onClick={onBack}>
          ← Back to editor
        </button>
      </div>
    </div>
  );
}
