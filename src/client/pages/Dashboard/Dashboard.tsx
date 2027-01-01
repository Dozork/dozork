import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../app/AuthProvider";
import "./dashboard.css";

const navigation = [
  { label: "Overview", available: true },
  { label: "Projects", available: false },
  { label: "Products", available: false },
  { label: "Customers", available: false },
  { label: "Licenses", available: false },
  { label: "Activations", available: false },
  { label: "API keys", available: false },
  { label: "Settings", available: false },
];

export function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setSigningOut(true);
    setError("");

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch {
      setError("Unable to sign out. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <main className="dashboard-shell">
      {menuOpen && (
        <button
          className="dashboard-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside
        className={`dashboard-sidebar ${
          menuOpen ? "dashboard-sidebar-open" : ""
        }`}
      >
        <div className="dashboard-sidebar-brand">
          <span>DOZORK<span className="dashboard-brand-dot">.</span></span>
          <span className="dashboard-brand-caption">
            LICENSING INFRASTRUCTURE
          </span>
        </div>

        <div className="dashboard-nav-heading">
          WORKSPACE
        </div>

        <nav className="dashboard-navigation" aria-label="Workspace navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`dashboard-nav-item ${
                item.available ? "dashboard-nav-active" : ""
              }`}
              disabled={!item.available}
              aria-current={item.available ? "page" : undefined}
              title={
                item.available
                  ? item.label
                  : `${item.label} is not available yet`
              }
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              {!item.available && (
                <span className="dashboard-nav-status">Soon</span>
              )}
            </button>
          ))}
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-account">
            <div className="dashboard-account-avatar">
              {user?.name?.trim().charAt(0).toUpperCase() || "D"}
            </div>

            <div className="dashboard-account-details">
              <strong>{user?.name || "Dozork user"}</strong>
              <span>{user?.email}</span>
            </div>
          </div>

          <button
            className="dashboard-signout"
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            {signingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            className="dashboard-menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="dashboard-topbar-label">
            YOUR WORKSPACE
          </div>

          <div className="dashboard-topbar-user">
            {user?.name || user?.email}
          </div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-page-heading">
            <div>
              <p className="dashboard-eyebrow">
                WORKSPACE
              </p>
              <h1>Overview</h1>
              <p className="dashboard-page-description">
                Manage your software licensing infrastructure from one place.
              </p>
            </div>
          </div>

          <section className="dashboard-welcome">
            <div className="dashboard-welcome-copy">
              <p className="dashboard-eyebrow">
                DOZORK WORKSPACE
              </p>

              <h2>
                Welcome{user?.name ? `, ${user.name}` : ""}.
              </h2>

              <p>
                Your workspace is ready. This is where your projects,
                products, customers and licensing operations will come
                together.
              </p>
            </div>

            <div className="dashboard-welcome-mark" aria-hidden="true">
              D<span>.</span>
            </div>
          </section>

          <section className="dashboard-development-note">
            <div className="dashboard-note-heading">
              <span className="dashboard-note-indicator" />
              PLATFORM DEVELOPMENT
            </div>

            <h3>Building your licensing workspace.</h3>

            <p>
              The dashboard foundation is in place. We're now building
              the connected project, customer and licensing workflows.
              Workspace information will be displayed here as those
              features become available.
            </p>
          </section>

          {error && (
            <p className="dashboard-error" role="alert">
              {error}
            </p>
          )}

          <footer className="dashboard-footer">
            <span>DOZORK</span>
            <span>Software licensing infrastructure.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
