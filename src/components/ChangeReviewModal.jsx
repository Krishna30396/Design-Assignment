import { useState } from "react";
import Modal from "./Modal.jsx";
import Button from "./Button.jsx";
import "./ChangeReviewModal.css";

/**
 * Screen 08 — AI Change Review (spec §08). Reused wherever a "major
 * change" needs review-before-apply (screens 05, 06, 09 per prototype map).
 * Shows only the proposed look — no before/after toggle — since it's opened
 * from a single clickable proposal card in chat, not a bulk diff review.
 */
export default function ChangeReviewModal({
  request = "Make the homepage feel more premium and less crowded.",
  changes,
  onApply,
  onCancel,
}) {
  const [applying, setApplying] = useState(false);
  const change = changes[0];

  const handleApply = () => {
    setApplying(true);
    setTimeout(() => onApply(changes), 500);
  };

  return (
    <Modal width={560} onClose={onCancel}>
      <p className="t-small c-muted crv__request">"{request}"</p>
      <h3 className="t-h2 c-ink" style={{ marginTop: 6 }}>
        I'd make {changes.length === 1 ? "one change" : `${changes.length} changes`}.
      </h3>

      {/* Abstract wireframe of the proposed look only — this is a "here's
          what it'll look like" preview, not a before/after diff. */}
      <div className="crv__wireframe crv__wireframe--after">
        <div className="crv__wf-badge">PROPOSED</div>
        <div className="crv__wf-content">
          <div className="crv__wf-eyebrow" />
          <div className="crv__wf-title" />
          <div className="crv__wf-body" />
          <div className="crv__wf-btn" />
        </div>
      </div>

      <div className="crv__list">
        <div className="crv__item">
          <div className="stack" style={{ gap: 2 }}>
            <span className="t-body c-ink" style={{ fontWeight: 500 }}>
              {change.location}
            </span>
            <span className="t-small c-muted">{change.after}</span>
          </div>
        </div>
      </div>

      <div className="row crv__footer">
        <button type="button" className="crv__ghost t-small" onClick={onCancel}>
          Cancel
        </button>
        <span className="spacer" />
        <Button variant="primary" loading={applying} onClick={handleApply}>
          Apply change{changes.length !== 1 ? "s" : ""}
        </Button>
      </div>
    </Modal>
  );
}
