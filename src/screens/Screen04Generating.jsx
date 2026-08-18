import { useEffect, useState } from "react";
import EditorShell from "../components/shell/EditorShell.jsx";
import Modal from "../components/Modal.jsx";
import "./Screen04Generating.css";

const PHASES = [
  "Analysing brand",
  "Structuring content & hierarchy",
  "Generating layout, copy and components",
  "Preparing responsive behaviour",
];

/** Screen 04 — Generating Draft (spec §04) */
export default function Screen04Generating({ brandName = "your brand", onComplete }) {
  const [progress, setProgress] = useState(4);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 7);
        if (next >= 100) {
          clearInterval(t);
          setTimeout(onComplete, 500);
        }
        return next;
      });
    }, 260);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activePhase = Math.min(PHASES.length - 1, Math.floor((progress / 100) * PHASES.length));

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div className="s04__shell-dim">
        <EditorShell
          projectName={brandName}
          railActive="sections"
          inspector={<div style={{ padding: "var(--space-5)" }} />}
        />
      </div>

      <Modal width={440}>
        <span className="s04__accent" aria-hidden="true" />
        <h3 className="t-h2 c-ink">Crafting your vision</h3>
        <p className="t-small c-muted" style={{ marginTop: 4 }}>
          Building {brandName}
        </p>

        <div className="s04__phases">
          {PHASES.map((label, i) => (
            <div className="row s04__phase" key={label}>
              {i < activePhase ? (
                <CheckDot />
              ) : i === activePhase ? (
                <PulseDot />
              ) : (
                <span className="s04__dot s04__dot--pending" />
              )}
              <span className={`t-body ${i <= activePhase ? "c-ink" : "c-muted"}`}>{label}</span>
            </div>
          ))}
        </div>

        <div className="s04__progress-row">
          <span className="t-small c-muted">{progress}% complete</span>
        </div>
        <div className="s04__bar">
          <div className="s04__bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="row" style={{ marginTop: "var(--space-6)" }}>
          <span className="spacer" />
          {confirmCancel ? (
            <span className="t-small c-muted">Cancel? </span>
          ) : (
            <button
              type="button"
              className="s04__cancel t-small"
              onClick={() => setConfirmCancel(true)}
            >
              Cancel generation
            </button>
          )}
        </div>
      </Modal>
    </div>
  );
}

function CheckDot() {
  return (
    <span className="s04__dot s04__dot--done">
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M1.5 4.5L3.3 6.3L7.5 2" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
function PulseDot() {
  return <span className="s04__dot s04__dot--active" />;
}
