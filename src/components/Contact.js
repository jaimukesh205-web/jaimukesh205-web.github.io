import { html, React } from "../lib/react.js";

export function Contact({ contact }) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return html`
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-eyebrow">06 // COMMUNICATION TERMINAL</span>
        <h2 className="section-title">
          CONNECT <span>WITH ME</span>
        </h2>
        <p className="section-subtitle">
          Open to robotics internships, academic collaborations, and engineering discussions.
        </p>
      </div>

      <div className="grid-2">
        <article className="panel">
          <h3 className="skill-cat-title">DIRECT CHANNELS</h3>
          <p style=${{ color: "var(--text-secondary)", margin: "0 0 14px" }}>
            <strong style=${{ color: "var(--text-primary)" }}>Email:</strong>${" "}
            <a
              href=${`mailto:${contact.email}`}
              style=${{ color: "var(--cyan)", textDecoration: "none" }}
            >
              ${contact.email}
            </a>
          </p>
          <p style=${{ color: "var(--text-secondary)", margin: "0 0 14px" }}>
            <strong style=${{ color: "var(--text-primary)" }}>Location:</strong> ${contact.location}
          </p>
          ${contact.availability &&
          html`
            <p style=${{ color: "var(--amber)", margin: "0 0 20px", fontWeight: 600 }}>
              <strong style=${{ color: "var(--text-primary)" }}>Availability:</strong> ${contact.availability}
            </p>
          `}

          <a href=${`mailto:${contact.email}`} className="btn btn-primary" style=${{ marginBottom: "18px" }}>
            Send Email Directly
          </a>

          <div style=${{ display: "grid", gap: "10px" }}>
            ${contact.linkedinUrl
              ? html`<a href=${contact.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">LinkedIn Profile ↗</a>`
              : html`
                  <div className="placeholder-link-box" aria-label="LinkedIn profile placeholder">
                    <span>LinkedIn Profile</span>
                    <span className="badge-pending">TO BE ADDED</span>
                  </div>
                `}

            ${contact.githubUrl
              ? html`<a href=${contact.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">GitHub Profile ↗</a>`
              : html`
                  <div className="placeholder-link-box" aria-label="GitHub profile placeholder">
                    <span>GitHub Profile</span>
                    <span className="badge-pending">TO BE ADDED</span>
                  </div>
                `}
          </div>
        </article>

        <article className="panel">
          <h3 className="skill-cat-title">SEND A MESSAGE</h3>
          <form onSubmit=${handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-name">NAME</label>
              <input
                id="contact-name"
                type="text"
                className="form-control"
                placeholder="Your name"
                value=${name}
                onInput=${(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">EMAIL</label>
              <input
                id="contact-email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value=${email}
                onInput=${(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                rows="4"
                className="form-control"
                placeholder="Write your message..."
                value=${message}
                onInput=${(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>

            ${error && html`<p className="form-error" role="alert">${error}</p>`}

            <button type="submit" className="btn btn-amber" style=${{ width: "100%", justifyContent: "center" }}>
              VALIDATE & PREPARE MESSAGE
            </button>

            ${submitted &&
            html`
              <div className="form-success" role="status">
                Message validated! Click${" "}
                <a
                  href=${`mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                  style=${{ color: "var(--amber)", fontWeight: 700 }}
                >
                  Open in Email Client
                </a>${" "}
                to send directly to ${contact.email}.
              </div>
            `}
          </form>
        </article>
      </div>
    </section>
  `;
}
