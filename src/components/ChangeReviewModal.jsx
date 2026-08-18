import { useState } from "react";
import Modal from "./Modal.jsx";
import Button from "./Button.jsx";
import "./ChangeReviewModal.css";

/**
 * Screen 08 — AI Change Review (spec §08). Reused wherever a "major
 * change" needs review-before-apply (screens 05, 06, 09 per prototype map).
 */
export default function ChangeReviewModal({
  request = "Make the homepage feel more premium and less crowded.",
  changes,
  onApply,
  onReviewIndividually,
  onCancel,
}) {
  const [selected, setSelected] = useState(() => new Set(changes.map((c) => c.id)));
  const [showAfter, setShowAfter] = useState(true);
  const [applying, setApplying] = useState(false);

  const toggle = (id) =>
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleApply = () => {
    setApplying(true);
    setTimeout(() => onApply(changes.filter((c) => selected.has(c.id))), 500);
  };

  return (
    <Modal width={620}>
      <p className="t-small c-muted crv__request">"{request}"</p>
      <h3 className="t-h2 c-ink" style={{ marginTop: 6 }}>
        I'd make {changes.length} changes.
      </h3>

      <div className="row crv__toggle-row">
        <div className="crv__switch">
          <button
            type="button"
            className={!showAfter ? "is-active" : ""}
            onClick={() => setShowAfter(false)}
          >
            Before
          </button>
          <button
            type="button"
            className={showAfter ? "is-active" : ""}
            onClick={() => setShowAfter(true)}
          >
            After
          </button>
        </div>
      </div>

      <div className="crv__list">
        {changes.map((c) => (
          <div className={`crv__item ${c.conflict ? "is-conflict" : ""}`} key={c.id}>
            <label className="crv__checkbox">
              <input
                type="checkbox"
                checked={selected.has(c.id)}
                onChange={() => toggle(c.id)}
              />
              <span />
            </label>
            <div className="stack" style={{ gap: 2 }}>
              <span className="t-body c-ink" style={{ fontWeight: 500 }}>
                {c.location}
              </span>
              <span className="t-small c-muted">
                {showAfter ? c.after : c.before || c.reason}
              </span>
              {c.conflict && (
                <span className="t-small crv__conflict-flag">Conflicts with a manual edit</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="row crv__footer">
        <button type="button" className="crv__ghost t-small" onClick={onCancel}>
          Cancel
        </button>
        <span className="spacer" />
        <Button
          variant="secondary"
          onClick={() => onReviewIndividually && onReviewIndividually(changes[0])}
        >
          Review individually
        </Button>
        <Button variant="primary" loading={applying} onClick={handleApply} disabled={selected.size === 0}>
          Apply changes
        </Button>
      </div>
    </Modal>
  );
}
