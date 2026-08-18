import "./LeftRail.css";

const ITEMS = [
  { key: "sections", label: "Sections", icon: SectionsIcon },
  { key: "pages", label: "Pages", icon: PagesIcon },
  { key: "styles", label: "Styles", icon: StylesIcon },
  { key: "assets", label: "Assets", icon: AssetsIcon },
  { key: "settings", label: "Settings", icon: SettingsIcon },
];

/**
 * Left rail — 56px fixed. Sections / Pages / Styles / Assets / Settings (spec §17)
 */
export default function LeftRail({ active = "sections", onChange }) {
  return (
    <nav className="left-rail">
      {ITEMS.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          className={`left-rail__item ${active === key ? "is-active" : ""}`}
          onClick={() => onChange && onChange(key)}
          title={label}
          aria-label={label}
        >
          <Icon />
        </button>
      ))}
    </nav>
  );
}

const p = { width: 18, height: 18, viewBox: "0 0 18 18", fill: "none" };
function SectionsIcon() {
  return (
    <svg {...p}>
      <rect x="3" y="3" width="12" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <rect x="3" y="9" width="12" height="6" rx="1" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
function PagesIcon() {
  return (
    <svg {...p}>
      <path d="M5 2.5H11L13.5 5V15.5H5V2.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M11 2.5V5H13.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
function StylesIcon() {
  return (
    <svg {...p}>
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
    </svg>
  );
}
function AssetsIcon() {
  return (
    <svg {...p}>
      <rect x="2.5" y="4" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="6.5" cy="8" r="1.2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4 13L7.5 9.5L10 12L12 9.5L15 13" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg {...p}>
      <circle cx="9" cy="9" r="2.6" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M9 2.7v1.6M9 13.7v1.6M15.3 9h-1.6M4.3 9H2.7M13.3 4.7l-1.1 1.1M5.8 12.2l-1.1 1.1M13.3 13.3l-1.1-1.1M5.8 5.8L4.7 4.7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
