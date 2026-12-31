
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

export function SiteLayout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-container">
          <nav className="nav-bar" aria-label="Main navigation">
            <Link
              className="logo"
              to="/"
              aria-label="Dozork home"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/brand/dozork-wordmark-white.png"
                alt="Dozork"
              />
            </Link>

            <div className="desktop-nav-links">
              <NavLink to="/product">Product</NavLink>
              <NavLink to="/pricing">Pricing</NavLink>
              <NavLink to="/documentation">Docs</NavLink>
              <NavLink to="/about">About</NavLink>
            </div>

            <div className="nav-account-actions">
              <Link className="nav-login" to="/login">
                Log in
              </Link>
              <Link className="nav-get-started" to="/signup">
                Get started
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <button
              className={`mobile-menu-toggle ${menuOpen ? "is-open" : ""}`}
              type="button"
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </nav>

          {menuOpen && (
            <div className="mobile-menu" id="mobile-navigation">
              <div className="mobile-menu-links">
                <NavLink to="/product">Product</NavLink>
                <NavLink to="/pricing">Pricing</NavLink>
                <NavLink to="/how-it-works">How it works</NavLink>
                <NavLink to="/documentation">Documentation</NavLink>
                <NavLink to="/about">About</NavLink>
              </div>

              <div className="mobile-menu-account-actions">
                <Link className="mobile-menu-login" to="/login">
                  Log in
                </Link>
                <Link
                  className="mobile-menu-get-started"
                  to="/signup"
                >
                  Get started
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-main">
            <Link className="logo" to="/" aria-label="Dozork home">
              <img
                src="/brand/dozork-wordmark-white.png"
                alt="Dozork"
              />
            </Link>

            <Link to="/how-it-works">How it works</Link>
          </div>

          <div className="footer-bottom">
            <a href="mailto:hello@dozork.com">Contact</a>
            <span>© {new Date().getFullYear()} Dozork</span>
          </div>
        </div>
      </footer>
    </>
  );
}
