import { html, React } from "../lib/react.js";

const QUICK_ANSWERS = [
  {
    key: "about",
    label: "Who is Jai?",
    reply:
      "Jai Mukesh R.C is a 2nd-year Robotics & Automation Engineering student at Dhaanish Chennai College of Engineering (Current CGPA: 9.35 / 10.0), specializing in CAD, embedded systems, and intelligent automation.",
  },
  {
    key: "projects",
    label: "Projects?",
    reply:
      "3 interactive projects: (01) 12-DOF Quadruped Robot Dog (Fusion 360 + ESP32), (02) 5-Station Warehouse Process Constraints Simulation (SWYNEX Task 1), and (03) Articulated Robotic Arm CAD & 3D Kinematic Model.",
  },
  {
    key: "skills",
    label: "Top Skills?",
    reply:
      "Python (Advanced), C++ (Advanced), C, ROS 2, Arduino, Fusion 360, AutoCAD, MATLAB, Excel, and Orange — fluent in English, Tamil, Sourashtra, and Hindi (Basics).",
  },
  {
    key: "contact",
    label: "Contact?",
    reply:
      "Jai is Open to Work and Ready to Relocate! Reach him at jaimukesh205@gmail.com or connect via LinkedIn and GitHub in the Contact section below.",
  },
];

export function JarvisAssistant({ suggestions, bootDone, onNavigate }) {
  const [open, setOpen] = React.useState(false);
  const [activeReply, setActiveReply] = React.useState(
    "Welcome! You're viewing Jai Mukesh R.C's Robotics & AI Engineering portfolio. Select a topic or jump directly to any section below."
  );

  // Automatically open right after the 20s 3D intro finishes (or when skipped)
  React.useEffect(() => {
    if (!bootDone) return;
    const timer = setTimeout(() => {
      setOpen(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [bootDone]);

  const jumpTo = (target) => {
    const id = target.replace(/^#/, "");
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return html`
    <aside className="jarvis-widget" aria-label="Portfolio welcome assistant">
      ${open &&
      html`
        <div className="jarvis-panel" role="dialog" aria-label="Portfolio welcome and navigation guide">
          <div className="jarvis-panel-head">
            <span>
              <span className="status-dot" style=${{ marginRight: "6px" }} aria-hidden="true"></span>
              JARVIS // PORTFOLIO GUIDE
            </span>
            <button
              type="button"
              onClick=${() => setOpen(false)}
              style=${{
                background: "transparent",
                border: "none",
                color: "var(--amber)",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
              }}
              aria-label="Minimize welcome assistant"
            >
              [X]
            </button>
          </div>

          <div className="jarvis-reply-box" aria-live="polite">
            ${activeReply}
          </div>

          <div className="jarvis-faq-row" role="group" aria-label="Quick portfolio questions">
            ${QUICK_ANSWERS.map(
              (qa) => html`
                <button
                  key=${qa.key}
                  type="button"
                  className="viewer-chip"
                  onClick=${() => setActiveReply(qa.reply)}
                >
                  ${qa.label}
                </button>
              `
            )}
          </div>

          <div className="jarvis-suggestions">
            ${suggestions.map(
              (sug) => html`
                <button
                  key=${sug.target}
                  type="button"
                  className="jarvis-sug-btn"
                  onClick=${() => jumpTo(sug.target)}
                >
                  ${sug.label}
                </button>
              `
            )}
          </div>
        </div>
      `}

      <button
        type="button"
        className="jarvis-toggle"
        aria-expanded=${open}
        onClick=${() => setOpen((prev) => !prev)}
      >
        <span className="status-dot" aria-hidden="true"></span>
        ${open ? "HIDE ASSISTANT" : "JARVIS ASSISTANT"}
      </button>
    </aside>
  `;
}
