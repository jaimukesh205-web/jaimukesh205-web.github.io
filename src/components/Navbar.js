import { html, React } from "../lib/react.js";

export function Navbar({ system, navItems, activeId, onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleNavClick = (e, id) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  return html`
    <header className="navbar">
      <nav className="nav-inner" aria-label="Primary navigation">
        <a href="#home" className="brand-block">
          <span className="brand-id">
            ${system.brand} <span>// ${system.unitId}</span>
          </span>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true"></span>
            ${system.status}
          </span>
          <span className="brand-meta">${system.systemTag}</span>
        </a>

        <ul className="nav-links">
          ${navItems.map(
            (item) => html`
              <li key=${item.id}>
                <a
                  href=${`#${item.id}`}
                  className=${activeId === item.id ? "active" : ""}
                  onClick=${(e) => handleNavClick(e, item.id)}
                >
                  ${item.num} ${item.label}
                </a>
              </li>
            `
          )}
        </ul>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded=${menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick=${() => setMenuOpen((prev) => !prev)}
        >
          ${menuOpen ? "CLOSE [X]" : "MENU [=]"}
        </button>
      </nav>

      ${menuOpen &&
      html`
        <div id="mobile-nav-drawer" className="mobile-drawer">
          ${navItems.map(
            (item) => html`
              <a
                key=${item.id}
                href=${`#${item.id}`}
                className=${activeId === item.id ? "active" : ""}
                onClick=${(e) => handleNavClick(e, item.id)}
              >
                ${item.num} // ${item.label}
              </a>
            `
          )}
        </div>
      `}
    </header>
  `;
}
