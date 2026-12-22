import { html } from "../lib/react.js";

export function Education({ education }) {
  return html`
    <section id="education" className="section">
      <div className="section-header">
        <span className="section-eyebrow">05 // ACADEMIC FOUNDATION</span>
        <h2 className="section-title">
          EDUCATION <span>RECORD</span>
        </h2>
      </div>

      <div className="grid-2">
        <article className="panel">
          <p
            style=${{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--cyan)",
              margin: "0 0 6px",
            }}
          >
            UNDERGRADUATE ENGINEERING
          </p>
          <h3
            style=${{
              fontFamily: "var(--font-display)",
              fontSize: "1.18rem",
              margin: "0 0 6px",
            }}
          >
            ${education.institution}
          </h3>
          <p style=${{ color: "var(--amber)", margin: "0 0 12px", fontWeight: 600 }}>
            ${education.department}
          </p>

          <div className="edu-meta-grid">
            <div className="edu-stat">
              <div className="edu-stat-label">Academic Year</div>
              <div className="edu-stat-val">${education.academicYear}</div>
            </div>
            <div className="edu-stat">
              <div className="edu-stat-label">Semester</div>
              <div className="edu-stat-val">${education.semester}</div>
            </div>
            <div className="edu-stat">
              <div className="edu-stat-label">Current CGPA</div>
              <div className="edu-stat-val" style=${{ color: "var(--cyan)" }}>${education.cgpa}</div>
            </div>
            <div className="edu-stat">
              <div className="edu-stat-label">Expected Graduation</div>
              <div className="edu-stat-val">${education.expectedGraduation}</div>
            </div>
          </div>
        </article>

        <article className="panel">
          <p
            style=${{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--cyan)",
              margin: "0 0 6px",
            }}
          >
            HIGHER SECONDARY EDUCATION
          </p>
          <h3
            style=${{
              fontFamily: "var(--font-display)",
              fontSize: "1.18rem",
              margin: "0 0 8px",
            }}
          >
            ${education.school}
          </h3>
          <p style=${{ color: "var(--text-secondary)", margin: 0 }}>
            Completed higher secondary schooling before pursuing undergraduate studies in Robotics and Automation Engineering.
          </p>
        </article>
      </div>
    </section>
  `;
}
