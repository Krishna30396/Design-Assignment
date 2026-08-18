import "./SectionToolbar.css";

/**
 * Editor / SectionToolbar — floating 32px toolbar above selected canvas section.
 * States: Hidden / Visible / Hovered (spec §07)
 */
export default function SectionToolbar({
  label,
  onAI,
  onDuplicate,
  onDelete,
  onMove,
  className = "",
}) {
  return (
    <div className={`sec-toolbar enter-fade ${className}`}>
      <IconBtn onClick={onMove} title="Move">
        <MoveIcon />
      </IconBtn>
      <span className="sec-toolbar__label t-label">{label}</span>
      <span className="sec-toolbar__divider" />
      <IconBtn onClick={onAI} title="Ask to refine" accent>
        <SparkSmallIcon />
      </IconBtn>
      <IconBtn onClick={onDuplicate} title="Duplicate">
        <DuplicateIcon />
      </IconBtn>
      <IconBtn onClick={onDelete} title="Delete">
        <DeleteIcon />
      </IconBtn>
    </div>
  );
}

function IconBtn({ children, onClick, title, accent }) {
  return (
    <button
      type="button"
      className={`sec-toolbar__btn ${accent ? "is-accent" : ""}`}
      onClick={onClick}
      title={title}
      aria-label={title}
    >
      {children}
    </button>
  );
}

const iconProps = { width: 14, height: 14, viewBox: "0 0 14 14", fill: "none" };

function MoveIcon() {
  return (
    <svg {...iconProps}>
      <path d="M7 1v12M1 7h12M3 4L1 7l2 3M11 4l2 3-2 3M4 3l3-2 3 2M4 11l3 2 3-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SparkSmallIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z" fill="currentColor" />
    </svg>
  );
}
function DuplicateIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2 9.5V2.5C2 1.7 2.7 1 3.5 1H9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function DeleteIcon() {
  return (
    <svg {...iconProps}>
      <path d="M2.5 3.5H11.5M5.5 3.5V2.3C5.5 1.9 5.8 1.5 6.3 1.5H7.7C8.1 1.5 8.5 1.9 8.5 2.3V3.5M4 3.5L4.5 11.5C4.5 12 5 12.5 5.5 12.5H8.5C9 12.5 9.5 12 9.5 11.5L10 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
