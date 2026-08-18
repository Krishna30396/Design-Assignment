import { useState } from "react";
import TextInput from "../components/TextInput.jsx";
import ChoiceCard from "../components/ChoiceCard.jsx";
import Button from "../components/Button.jsx";
import "./Screen01Introduction.css";

const GOALS = [
  { key: "sell", title: "Sell products", desc: "Set up a store and start taking orders.", icon: BagIcon },
  { key: "book", title: "Get bookings", desc: "Let people schedule time with you.", icon: CalendarIcon },
  { key: "leads", title: "Get leads", desc: "Capture interest and follow up later.", icon: MailIcon },
  { key: "brand", title: "Build my brand", desc: "A presence that reflects who you are.", icon: SparkIcon },
];

/**
 * Screen 01 — Introduction (spec §01)
 * No editor chrome. Warm canvas. Centered ~680px column.
 */
export default function Screen01Introduction({ onContinue }) {
  const [text, setText] = useState("");
  const [goal, setGoal] = useState(null);
  const [touched, setTouched] = useState(false);

  const meaningfulText = text.trim().length >= 12;
  const canContinue = meaningfulText && goal;

  const handleContinue = () => {
    if (!canContinue) {
      setTouched(true);
      return;
    }
    onContinue({ businessDescription: text, goal });
  };

  return (
    <div className="s01">
      <div className="s01__col enter">
        <span className="s01__accent" aria-hidden="true" />
        <h1 className="t-display c-ink s01__heading" style={{ textAlign: "center" }}>
          Let's build your online presence.
        </h1>
        <p className="t-body-lg c-muted s01__support">
          Describe your business, your goals, and your vision. The more detail you provide, the
          more tailored your new website will be.
        </p>

        <div className="s01__field">
          <TextInput
            as="textarea"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell me about your business…"
            error={touched && !meaningfulText ? "Tell me a bit more so I can tailor the result." : null}
          />
        </div>

        <h2 className="t-h2 c-ink s01__question">What do you want your website to help you do?</h2>

        <div className="s01__grid">
          {GOALS.map((g) => (
            <ChoiceCard
              key={g.key}
              icon={<g.icon />}
              title={g.title}
              description={g.desc}
              selected={goal === g.key}
              onClick={() => setGoal(g.key)}
            />
          ))}
        </div>
        {touched && !goal && (
          <p className="t-small" style={{ color: "#c94a3b", marginTop: "var(--space-2)" }}>
            Pick a goal to continue.
          </p>
        )}

        <div className="row s01__cta-row">
          <span className="spacer" />
          <Button variant="primary" disabled={touched && !canContinue} onClick={handleContinue}>
            Continue →
          </Button>
        </div>
      </div>
    </div>
  );
}

const iconProps = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none" };

function BagIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 5.5h8L11.4 13.5H4.6L4 5.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6 5.5V4.2A2 2 0 0 1 8 2.2a2 2 0 0 1 2 2v1.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 6.5h11" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.3 2.3v2.4M10.7 2.3v2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2.2" y="4" width="11.6" height="8.5" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.8 4.8L8 9.1l5.2-4.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SparkIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 2L9.2 6.8L14 8L9.2 9.2L8 14L6.8 9.2L2 8L6.8 6.8L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
