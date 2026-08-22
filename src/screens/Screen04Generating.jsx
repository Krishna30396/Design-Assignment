import { useEffect, useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import Modal from "../components/Modal.jsx";
import "./Screen04Generating.css";

const PHASES = [
  {
    title: "PHASE 1",
    desc: "Analyzing brand archetype and competitive landscape. Establishing minimal luxury design parameters.",
  },
  {
    title: "PHASE 2",
    desc: "Structuring data schema. Defining grid system, typographic hierarchy (Newsreader & Hanken Grotesk), and color palette (Warm Neutrals).",
  },
  {
    title: "PHASE 3",
    desc: "Generating high-fidelity components and writing editorial copy. Assembling homepage layout with masonry product grid...",
  },
  {
    title: "PHASE 4",
    desc: "Finalizing interactions and publishing staging link.",
  },
];

export default function Screen04Generating({ brandName = "Lumina Botanica", onComplete }) {
  const [progress, setProgress] = useState(4);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    let completeTimer;
    const t = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 5);
        if (next >= 100) {
          clearInterval(t);
          completeTimer = setTimeout(onComplete, 500);
        }
        return next;
      });
    }, 400);
    // Clearing `t` alone left `completeTimer` free to fire after unmount
    // (e.g. the user backs out right as progress hits 100%), yanking them
    // forward into firstDraft from whatever screen they'd already moved to.
    return () => {
      clearInterval(t);
      clearTimeout(completeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activePhase = Math.min(PHASES.length - 1, Math.floor((progress / 100) * PHASES.length));

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div className="s04__shell-dim">
        <EditorShell
          projectName={brandName === "your brand" ? "Project Untitled" : brandName}
          railActive="sections"
          inspector={
            <div className="s04__inspector-panel">
              <div className="s04__inspector-header">
                <span style={{ fontSize: 13 }}>✨ AI DESIGN PARTNER</span>
              </div>
              <div className="s04__inspector-body">
                [[ AI_CHRONICLE_SLOT ]]
              </div>
              <div className="s04__inspector-footer">
                <div className="s04__chat-input">Ask Arch to refine your layout...</div>
              </div>
            </div>
          }
        />
      </div>

      <div className="s04__modal-overlay">
        <div className="s04__modal-card">
          <div className="s04__modal-header">
            <div className="s04__refresh-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <polyline points="1 20 1 14 7 14"></polyline>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
              </svg>
            </div>
            <div>
              <h3 className="t-h2 c-ink" style={{ fontWeight: 500 }}>Crafting Your Vision</h3>
              <p className="t-body c-muted" style={{ marginTop: 2, fontSize: 14 }}>
                AI Design Partner is building '{brandName}'
              </p>
            </div>
          </div>

          <div className="s04__phases">
            {PHASES.map((phase, i) => (
              <div className="s04__phase" key={phase.title}>
                <div className="s04__phase-icon-wrap">
                  {i < activePhase ? (
                    <CheckDot />
                  ) : i === activePhase ? (
                    <PulseDot />
                  ) : (
                    <span className="s04__dot s04__dot--pending" />
                  )}
                  {i < PHASES.length - 1 && <div className="s04__phase-line" />}
                </div>
                <div className="s04__phase-content">
                  <div className={`t-label ${i <= activePhase ? "c-ink" : "c-muted"}`} style={{ letterSpacing: "0.05em", fontSize: 11 }}>
                    {phase.title}
                  </div>
                  <div className={`t-body ${i <= activePhase ? "c-ink" : "c-muted"}`} style={{ marginTop: 4, fontSize: 13, lineHeight: 1.4 }}>
                    {phase.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="s04__modal-footer">
            <div className="s04__progress-info">
              <span className="t-label c-muted" style={{ fontSize: 11 }}>{progress}% COMPLETE</span>
            </div>
            {confirmCancel ? (
              <span className="t-small c-muted" style={{ fontSize: 12 }}>Cancel?</span>
            ) : (
              <button type="button" className="s04__cancel" onClick={() => setConfirmCancel(true)}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4 }}>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckDot() {
  return (
    <span className="s04__dot s04__dot--done">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
  );
}

function PulseDot() {
  return (
    <span className="s04__dot s04__dot--active">
      <div className="s04__dot-inner" />
    </span>
  );
}
