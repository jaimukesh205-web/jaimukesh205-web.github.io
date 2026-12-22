import { html, React } from "../lib/react.js";
import { Quadruped3DViewer } from "./Quadruped3DViewer.js";
import { Warehouse3DViewer } from "./Warehouse3DViewer.js";
import { RobotArm3DViewer } from "./RobotArm3DViewer.js";

function ProjectMedia({ project }) {
  const [viewTab, setViewTab] = React.useState("3d");
  const [activeImg, setActiveImg] = React.useState(0);

  if (project.has3DViewer) {
    const current = project.images[activeImg] || project.images[0];
    if (project.hasArm3DViewer) {
    return html`<${RobotArm3DViewer} />`;
  }

  return html`
      <div>
        <div className="viewer-mode-tabs" role="tablist" aria-label="Project visualization mode">
          <button
            type="button"
            role="tab"
            aria-selected=${viewTab === "3d"}
            className=${`viewer-tab ${viewTab === "3d" ? "active" : ""}`}
            onClick=${() => setViewTab("3d")}
          >
            3D INTERACTIVE MODEL
          </button>
          <button
            type="button"
            role="tab"
            aria-selected=${viewTab === "cad"}
            className=${`viewer-tab ${viewTab === "cad" ? "active" : ""}`}
            onClick=${() => setViewTab("cad")}
          >
            FUSION 360 CAD RENDERS
          </button>
        </div>

        ${viewTab === "3d"
          ? html`<${Quadruped3DViewer} />`
          : html`
              <div>
                <div className="project-viewport">
                  <img src=${current.src} alt=${current.caption} loading="lazy" />
                </div>
                <p
                  style=${{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--cyan)",
                    margin: "8px 0 0",
                  }}
                >
                  CAD VIEW ${activeImg + 1}/${project.images.length} :: ${current.caption}
                </p>
                <div className="project-thumbs" role="group" aria-label="Select project CAD view">
                  ${project.images.map(
                    (img, idx) => html`
                      <button
                        key=${img.src}
                        type="button"
                        className=${`thumb-btn ${idx === activeImg ? "active" : ""}`}
                        onClick=${() => setActiveImg(idx)}
                        aria-label=${`View ${img.caption}`}
                        aria-pressed=${idx === activeImg}
                      >
                        <img src=${img.src} alt=${img.caption} loading="lazy" />
                      </button>
                    `
                  )}
                </div>
              </div>
            `}
      </div>
    `;
  }

  if (project.hasArm3DViewer) {
    return html`<${RobotArm3DViewer} />`;
  }

  return html`
    <div>
      <${Warehouse3DViewer} />
      <div className="project-telemetry-card">
        <div className="viewer-3d-hud" style=${{ borderRadius: "8px 8px 0 0" }}>
          <span>PROJECT TELEMETRY // VALIDATED OUTPUT</span>
          <span>POWERSHELL DISCRETE-EVENT SIM</span>
        </div>
        <div className="edu-meta-grid" style=${{ marginTop: 0, padding: "16px" }}>
          ${(project.metrics || []).map(
            (m) => html`
              <div key=${m.label} className="edu-stat">
                <div className="edu-stat-label">${m.label}</div>
                <div className="edu-stat-val" style=${{ color: "var(--cyan)" }}>${m.value}</div>
              </div>
            `
          )}
        </div>
        ${project.repoUrl &&
        html`
          <div style=${{ padding: "0 16px 16px" }}>
            <a
              href=${project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style=${{ width: "100%", justifyContent: "center" }}
            >
              View Repository on GitHub ↗
            </a>
          </div>
        `}
      </div>
    </div>
  `;
}

export function Projects({ projects }) {
  return html`
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-eyebrow">04 // ENGINEERING PROJECTS</span>
        <h2 className="section-title">
          FEATURED <span>PROJECTS</span>
        </h2>
        <p className="section-subtitle">
          Hands-on robotics hardware design, simulation, and process constraint engineering.
        </p>
      </div>

      <div style=${{ display: "grid", gap: "24px" }}>
        ${projects.map(
          (project) => html`
            <article key=${project.id} className="panel">
              <div className="project-layout">
                <${ProjectMedia} project=${project} />

                <div>
                  <div style=${{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "12px" }}>
                    <span className="status-pill">PROJECT ${project.number}</span>
                    <span
                      className="status-badge-ongoing"
                      style=${{
                        marginBottom: 0,
                        background: project.isOngoing ? "var(--amber-soft)" : "var(--cyan-soft)",
                        color: project.isOngoing ? "var(--amber)" : "var(--cyan)",
                        borderColor: project.isOngoing ? "rgba(255, 171, 0, 0.35)" : "var(--cyan-border)",
                      }}
                    >
                      <span
                        className="status-dot"
                        style=${{
                          background: project.isOngoing ? "var(--amber)" : "var(--cyan)",
                          boxShadow: project.isOngoing ? "0 0 8px var(--amber)" : "0 0 8px var(--cyan)",
                        }}
                        aria-hidden="true"
                      ></span>
                      STATUS: ${project.status.toUpperCase()}
                    </span>
                  </div>

                  <h3
                    style=${{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.45rem",
                      margin: "0 0 12px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    ${project.title}
                  </h3>

                  <p style=${{ color: "var(--text-secondary)", margin: "0 0 16px" }}>
                    ${project.description}
                  </p>

                  <h4
                    style=${{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.78rem",
                      color: "var(--cyan)",
                      letterSpacing: "0.08em",
                      margin: "0 0 6px",
                    }}
                  >
                    TECHNICAL HIGHLIGHTS
                  </h4>
                  <ul className="highlight-list">
                    ${project.highlights.map((item) => html`<li key=${item}>${item}</li>`)}
                  </ul>

                  ${project.disclaimer &&
                  html`
                    <p
                      style=${{
                        marginTop: "18px",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        border: "1px solid rgba(255, 171, 0, 0.25)",
                        background: "rgba(255, 171, 0, 0.06)",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        color: "var(--amber)",
                        marginBottom: 0,
                      }}
                    >
                      NOTE: ${project.disclaimer}
                    </p>
                  `}

                  ${(project.has3DViewer || project.hasArm3DViewer) &&
                  project.repoUrl &&
                  html`
                    <div style=${{ marginTop: "16px" }}>
                      <a
                        href=${project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        View Repository on GitHub ↗
                      </a>
                    </div>
                  `}
                </div>
              </div>
            </article>
          `
        )}
      </div>
    </section>
  `;
}
