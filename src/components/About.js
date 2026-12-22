import { html } from "../lib/react.js";

export function About({ about }) {
  return html`
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-eyebrow">02 // BIOGRAPHY & PROFILE</span>
        <h2 className="section-title">
          ABOUT <span>ME</span>
        </h2>
      </div>

      <div className="panel" style=${{ marginBottom: "20px" }}>
        ${about.paragraphs.map(
          (para, i) => html`
            <p
              key=${i}
              style=${{
                margin: i === about.paragraphs.length - 1 ? 0 : "0 0 14px",
                color: i === 0 ? "var(--text-primary)" : "var(--text-secondary)",
                fontSize: "1.02rem",
              }}
            >
              ${para}
            </p>
          `
        )}
      </div>

      <div className="grid-2">
        <article className="panel">
          <h3 className="skill-cat-title">
            <span aria-hidden="true">◈</span> Languages Known
          </h3>
          <div className="skill-pills">
            ${(about.languages || []).map(
              (lang) => html`
                <div key=${lang} className="skill-pill">
                  <span className="skill-name">${lang}</span>
                </div>
              `
            )}
          </div>
        </article>

        <article className="panel">
          <h3 className="skill-cat-title">
            <span aria-hidden="true">◈</span> Core Strengths
          </h3>
          <div className="skill-pills">
            ${(about.strengths || []).map(
              (str) => html`
                <div key=${str} className="skill-pill">
                  <span className="skill-name">${str}</span>
                </div>
              `
            )}
          </div>
        </article>
      </div>
    </section>
  `;
}
