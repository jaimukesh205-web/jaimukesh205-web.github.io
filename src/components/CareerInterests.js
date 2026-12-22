import { html, React } from "../lib/react.js";

export function CareerInterests({ interests, objective }) {
  const [selected, setSelected] = React.useState(0);

  return html`
    <section id="vision" className="section">
      <div className="section-header">
        <span className="section-eyebrow">05B // CAREER INTERESTS & VISION</span>
        <h2 className="section-title">
          CAREER <span>VISION</span>
        </h2>
      </div>

      <div className="grid-3" style=${{ marginBottom: "24px" }}>
        ${interests.map(
          (item, idx) => html`
            <button
              key=${item.title}
              type="button"
              className=${`panel interest-card ${selected === idx ? "active" : ""}`}
              onClick=${() => setSelected(idx)}
              aria-pressed=${selected === idx}
            >
              <h3 className="interest-title">◈ ${item.title}</h3>
              <p className="interest-desc">${item.detail}</p>
            </button>
          `
        )}
      </div>

      <article className="panel" style=${{ borderColor: "rgba(255, 171, 0, 0.35)" }}>
        <p
          style=${{
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
            color: "var(--amber)",
            letterSpacing: "0.1em",
            margin: "0 0 8px",
          }}
        >
          LONG-TERM CAREER OBJECTIVE
        </p>
        <p style=${{ margin: 0, fontSize: "1.02rem", color: "var(--text-primary)" }}>
          "${objective}"
        </p>
      </article>
    </section>
  `;
}
