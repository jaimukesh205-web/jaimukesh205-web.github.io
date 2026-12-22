import { html } from "../lib/react.js";

export function Footer({ system }) {
  return html`
    <footer className="footer">
      <p style=${{ margin: 0 }}>
        © 2026 Jai Mukesh R.C | ${system.brand} ${system.systemTag} | Robotics & Automation Engineering
      </p>
    </footer>
  `;
}
