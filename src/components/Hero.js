import { html, React } from "../lib/react.js";

export function Hero({ system, hero, contact }) {
  const [typedText, setTypedText] = React.useState("");
  const fullIntro = hero.subtext;

  React.useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedText(fullIntro.slice(0, idx));
      if (idx >= fullIntro.length) clearInterval(interval);
    }, 24);
    return () => clearInterval(interval);
  }, [fullIntro]);

  return html`
    <section id="home" className="section section-hero">
      <div className="hero-grid">
        <div>
          <div className="hero-sys-row">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true"></span>
              ${system.heroLabel}
            </span>
            ${system.availabilityBadge &&
            html`
              <span
                className="status-pill"
                style=${{
                  background: "var(--amber-soft)",
                  borderColor: "rgba(255, 123, 0, 0.4)",
                  color: "var(--amber)",
                }}
              >
                ${system.availabilityBadge}
              </span>
            `}
            <span className="sys-msg">// ${system.systemMessage}</span>
          </div>

          <p className="hero-hello">${hero.greeting}</p>
          <h1 className="hero-name">
            JAI MUKESH <span>R.C</span>
          </h1>
          <p className="hero-role">${hero.role}</p>

          <blockquote className="hero-quote">"${hero.tagline}"</blockquote>

          <p className="hero-desc" aria-live="polite">
            ${typedText}
            <span aria-hidden="true" style=${{ color: "var(--cyan)" }}>|</span>
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          ${hero.gratitudeNote &&
          html`
            <p
              className="hero-gratitude"
              style=${{
                marginTop: "16px",
                marginBottom: 0,
                fontFamily: "var(--font-mono)",
                fontSize: "0.84rem",
                color: "var(--text-secondary)",
                letterSpacing: "0.02em",
              }}
            >
              <span style=${{ color: "var(--cyan)", marginRight: "8px" }}>//</span>
              ${hero.gratitudeNote}
            </p>
          `}
        </div>

        <aside className="hud-frame" aria-label="Engineer identification frame">
          <div className="profile-box">
            ${hero.profilePhotoUrl
              ? html`<img src=${hero.profilePhotoUrl} alt=${hero.profilePhotoAlt} />`
              : html`
                  <div className="profile-placeholder-ring" aria-hidden="true">
                    JM-01
                  </div>
                  <p
                    style=${{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.86rem",
                      color: "var(--cyan)",
                      margin: "0 0 6px",
                    }}
                  >
                    ENGINEER PROFILE FRAME
                  </p>
                  <p
                    style=${{
                      fontSize: "0.82rem",
                      color: "var(--text-secondary)",
                      margin: 0,
                      maxWidth: "240px",
                    }}
                  >
                    Add your professional photograph to <code>assets/profile.jpg</code> to display here.
                  </p>
                `}
          </div>
          <div className="hud-meta-bar">
            <span>ID: ${system.unitId}</span>
            ${contact?.linkedinUrl
              ? html`<a
                  href=${contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  style=${{ color: "var(--cyan)", textDecoration: "none" }}
                >
                  LINKEDIN PROFILE ↗
                </a>`
              : html`<span>DISCIPLINE: ROBOTICS & AI</span>`}
          </div>
        </aside>
      </div>
    </section>
  `;
}
