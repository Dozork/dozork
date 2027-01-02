import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../app/AuthProvider";
import "./dashboard.css";

type Theme = "light" | "system" | "dark";

const navigation = [
  {
    heading: "Workspace",
    items: [{ label: "Overview", available: true, icon: "home" }],
  },
  {
    heading: "Licensing",
    items: [
      { label: "Projects", available: false, icon: "folder" },
      { label: "Products", available: false, icon: "box" },
      { label: "Customers", available: false, icon: "users" },
      { label: "Licenses", available: false, icon: "file" },
      { label: "Activations", available: false, icon: "devices" },
    ],
  },
  {
    heading: "Developer",
    items: [
      { label: "API keys", available: false, icon: "key" },
      { label: "Settings", available: false, icon: "sliders" },
    ],
  },
];

function NavIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
    folder: "M3 6h7l2 2h9v10H3z",
    box: "m12 3 8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9",
    users: "M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20 M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M17 11a3 3 0 1 0 0-6 M17 14.5a4 4 0 0 1 3 4V20",
    file: "M6 3h8l4 4v14H6z M14 3v5h4 M9 13h6 M9 17h6",
    devices: "M3 4h18v13H3z M8 21h8 M12 17v4",
    key: "M14 8a5 5 0 1 1-9.5 2 M9 12l11-9 M16 6l3 3 M13 9l3 3",
    sliders: "M4 7h16 M4 17h16 M9 4v6 M15 14v6",
  };

  return (
    <svg className="dc-nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name] || paths.file} />
    </svg>
  );
}

export function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("dozork-console-theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system";
    }
  });
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-dozork-theme", theme);
    try {
      localStorage.setItem("dozork-console-theme", theme);
    } catch {
      // The console still works when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Lock the workspace behind the mobile console.
  // Save and restore the original scroll position when it closes.
  useEffect(() => {
    if (!menuOpen || window.innerWidth > 760) return;

    const scrollY = window.scrollY;
    const body = document.body;

    const previousPosition = body.style.position;
    const previousTop = body.style.top;
    const previousWidth = body.style.width;
    const previousOverflow = body.style.overflow;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = previousPosition;
      body.style.top = previousTop;
      body.style.width = previousWidth;
      body.style.overflow = previousOverflow;

      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  const filteredNavigation = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return navigation;

    return navigation
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.label.toLowerCase().includes(query),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [search]);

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

  function closeMenu() {
    setMenuOpen(false);
    setSearch("");
  }

  const currentUser = user?.name || user?.email || "Dozork user";
  const initial = currentUser.trim().charAt(0).toUpperCase() || "D";

  return (
    <main className="dashboard-shell">
      {menuOpen && (
        <button
          className="dc-backdrop"
          type="button"
          aria-label="Close console navigation"
          onClick={closeMenu}
        />
      )}

      <aside
        id="dc-console-navigation"
        className={`dc-sidebar ${menuOpen ? "dc-sidebar-open" : ""}`}
        aria-label="Dozork console navigation"
      >
        <div className="dc-sidebar-head">
          <a className="dc-wordmark" href="/dashboard" onClick={closeMenu}>
            <span className="dc-wordmark-symbol" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span>Dozork</span>
            <span className="dc-wordmark-period">.</span>
          </a>

          <button
            className="dc-close-menu"
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
          >
            ×
          </button>
        </div>

        <label className="dc-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search navigation"
            aria-label="Search navigation"
          />

          <span className="dc-search-shortcut">/</span>
        </label>

        <nav className="dc-navigation" aria-label="Workspace">
          {filteredNavigation.map((group) => (
            <section className="dc-nav-group" key={group.heading}>
              <h2>{group.heading}</h2>

              {group.items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`dc-nav-item ${
                    item.available ? "is-active" : ""
                  }`}
                  disabled={!item.available}
                  aria-current={item.available ? "page" : undefined}
                  title={
                    item.available
                      ? item.label
                      : `${item.label} is not available yet`
                  }
                  onClick={closeMenu}
                >
                  <NavIcon name={item.icon} />
                  <span>{item.label}</span>

                  {!item.available && (
                    <small className="dc-coming-soon">Soon</small>
                  )}

                  {item.available && <span className="dc-active-mark" />}
                </button>
              ))}
            </section>
          ))}

          {filteredNavigation.length === 0 && (
            <p className="dc-no-results">No matching sections.</p>
          )}
        </nav>

        <div className="dc-sidebar-foot">
          <div className="dc-theme-area">
            <span className="dc-foot-label">Appearance</span>

            <div className="dc-theme-switch" role="group" aria-label="Theme">
              {(["light", "system", "dark"] as Theme[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={theme === option ? "is-selected" : ""}
                  aria-pressed={theme === option}
                  onClick={() => setTheme(option)}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="dc-account">
            <div className="dc-avatar" aria-hidden="true">
              {initial}
            </div>

            <div className="dc-account-copy">
              <strong>{currentUser}</strong>
              <span>{user?.email || "Workspace account"}</span>
            </div>

            <button
              className="dc-signout"
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              aria-label={signingOut ? "Signing out" : "Sign out"}
              title={signingOut ? "Signing out..." : "Sign out"}
            >
              {signingOut ? "…" : "↗"}
            </button>
          </div>
        </div>
      </aside>

      <section className="dc-main">
        <header className="dc-topbar">
          <div className="dc-topbar-left">
            <span className="dc-topbar-overline">YOUR WORKSPACE</span>
            <span className="dc-topbar-divider" />
            <span className="dc-topbar-context">Console</span>
          </div>

          <div className="dc-topbar-right">
            <span className="dc-status-dot" />
            <span>{user?.name || user?.email}</span>
          </div>
        </header>

        <div className="dc-content">
          <div className="dc-page-heading">
            <div>
              <span className="dc-eyebrow">WORKSPACE</span>
              <h1>Overview</h1>
              <p>
                Your software licensing infrastructure, in one place.
              </p>
            </div>
          </div>

          <section className="dc-welcome">
            <div className="dc-welcome-copy">
              <span className="dc-eyebrow">DOZORK CONSOLE</span>
              <h2>Welcome{user?.name ? `, ${user.name}` : ""}.</h2>
              <p>
                Your workspace is ready. This is where your projects,
                products, customers and licensing operations will come
                together.
              </p>
            </div>

            <div className="dc-welcome-mark" aria-hidden="true">
              <span className="dc-mark-corner dc-mark-one" />
              <span className="dc-mark-corner dc-mark-two" />
              <span className="dc-mark-corner dc-mark-three" />
              <span className="dc-mark-corner dc-mark-four" />
            </div>
          </section>

          <section className="dc-development">
            <div className="dc-development-label">
              <span className="dc-status-dot" />
              PLATFORM DEVELOPMENT
            </div>

            <h2>Building your licensing workspace.</h2>

            <p>
              The console foundation is in place. We're building the
              connected project, product, customer and licensing workflows.
              Workspace information will appear here as those capabilities
              become available.
            </p>
          </section>

          {error && (
            <p className="dc-error" role="alert">
              {error}
            </p>
          )}

          <footer className="dc-footer">
            <span>DOZORK</span>
            <span>Software licensing infrastructure.</span>
          </footer>
        </div>
      </section>

      <button
        id="dc-console-pill"
        className="dc-console-pill"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="dc-console-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <NavIcon name="sliders" />
        <span>Console</span>
      </button>
    </main>
  );
}
