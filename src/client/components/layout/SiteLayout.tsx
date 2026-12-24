
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="wordmark" to="/" aria-label="Dozork home">
            dozork<span>.</span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>

          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <NavLink to="/product" onClick={() => setMenuOpen(false)}>Product</NavLink>
            <NavLink to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</NavLink>
            <NavLink to="/documentation" onClick={() => setMenuOpen(false)}>Docs</NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          </nav>

          <div className="header-actions">
            <a className="text-link" href="mailto:hello@dozork.com">Contact</a>
            <a className="button button-dark button-small" href="mailto:hello@dozork.com">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <Link className="wordmark footer-wordmark" to="/">
            dozork<span>.</span>
          </Link>

          <p>
            Software licensing infrastructure.
            <br />
            Made for the people who build software.
          </p>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dozork</span>

          <div className="footer-links">
            <Link to="/product">Product</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/documentation">Documentation</Link>
            <Link to="/about">About</Link>
          </div>

          <span>Built for developers.</span>
        </div>
      </footer>
    </>
  );
}
