import { useState } from "react";
import Modal from "./Modal.jsx";
import Button from "./Button.jsx";
import "./ConflictModal.css";

/**
 * Screen 10 — Conflict / Recovery (spec §10). Never deletes user work
 * without an explicit choice; both paths remain neutral in weight.
 */
export default function ConflictModal({
  message = "This change conflicts with something you edited.",
  context = "You manually changed the hero spacing. The suggested change would replace that adjustment.",
  userVersion,
  aiVersion,
  onKeepMine,
  onUseAI,
  onReviewChanges,
  onCancel,
}) {
  const [choice, setChoice] = useState(null);

  return (
    <Modal width={640} onClose={onCancel}>
      <p className="t-small c-muted">Conflict detected</p>
      <h3 className="t-h2 c-ink" style={{ marginTop: 4 }}>
        {message}
      </h3>
      <p className="t-body c-muted" style={{ marginTop: 8 }}>
        {context}
      </p>

      <div className="conflict__compare">
        <button
          type="button"
          className={`conflict__col ${choice === "user" ? "is-chosen" : ""}`}
          onClick={() => setChoice("user")}
        >
          <span className="t-label c-muted">YOUR VERSION</span>
          <span className="t-body-lg c-ink" style={{ marginTop: 8 }}>
            {userVersion}
          </span>
        </button>
        <button
          type="button"
          className={`conflict__col is-ai ${choice === "ai" ? "is-chosen" : ""}`}
          onClick={() => setChoice("ai")}
        >
          <span className="t-label c-coral">SUGGESTED VERSION</span>
          <span className="t-body-lg c-ink" style={{ marginTop: 8 }}>
            {aiVersion}
          </span>
        </button>
      </div>

      <div className="row conflict__footer">
        <button type="button" className="conflict__ghost t-small" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="conflict__ghost t-small" onClick={onReviewChanges}>
          Review changes
        </button>
        <span className="spacer" />
        <Button
          variant="secondary"
          onClick={() => {
            setChoice("user");
            onKeepMine();
          }}
        >
          Keep mine
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            setChoice("ai");
            onUseAI();
          }}
        >
          Use suggested version
        </Button>
      </div>
    </Modal>
  );
}
