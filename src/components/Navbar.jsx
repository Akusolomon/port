import { Link, useLocation } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";
import "../styles/component/PageLayout/Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ dark, onToggleDark }) {
  const location = useLocation();
  const scrolled = useScrolled(20);

  return (
    <nav
      className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
      style={{ background: "var(--nav-bg)" }}
    >
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-mark">M.</span>
          <span className="navbar__logo-label">PORTFOLIO</span>
        </Link>

        <div className="navbar__right">
          <ul className="navbar__links">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`navbar__link${location.pathname === to ? " navbar__link--active" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className="navbar__theme-btn"
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
          >
            {dark ? "☀" : "◐"}
          </button>
        </div>
      </div>
    </nav>
  );
}
