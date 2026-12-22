import { html } from "../lib/react.js";

export function Skills({ skills }) {
  return html`
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-eyebrow">03 // TECHNICAL ARSENAL</span>
        <h2 className="section-title">
          TECHNICAL <span>SKILLS</span>
        </h2>
        <p className="section-subtitle">
          Core tools, languages, and engineering platforms I am actively learning and applying.
        </p>
      </div>

      <div className="grid-2">
        ${skills.map(
          (group) => html`
            <article key=${group.category} className="panel">
              <h3 className="skill-cat-title">
                <span aria-hidden="true">◈</span> ${group.category}
              </h3>
              <div className="skill-pills">
                ${group.items.map(
                  (skill) => html`
                    <div key=${skill.name} className="skill-pill">
                      <span className="skill-name">${skill.name}</span>
                      <span className="skill-tag">${skill.tag}</span>
                    </div>
                  `
                )}
              </div>
            </article>
          `
        )}
      </div>
    </section>
  `;
}
