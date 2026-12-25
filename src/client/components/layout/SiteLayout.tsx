import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

export function SiteLayout() {
  const { pathname } = useLocation();
    useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header className="nav">
        <nav className="wrap" aria-label="Main navigation">
          <Link className="logo" to="/">dozork<span>.</span></Link>
          <NavLink to="/product">Product</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
          <NavLink to="/documentation">Docs</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="wrap">
          <span className="logo">dozork<span>.</span></span>
          <Link to="/how-it-works">How it works</Link>
          <a href="mailto:hello@dozork.com">Contact</a>
          <a>© {new Date().getFullYear()} Dozork</a>
        </div>
      </footer>
    </>
  );
}
