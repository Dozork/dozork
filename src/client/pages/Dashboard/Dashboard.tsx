import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../app/AuthProvider";

export function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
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
    <main className="dashboard-entry">
      <header className="dashboard-entry-header">
        <span className="dashboard-brand">
          DOZORK<span>.</span>
        </span>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
        >
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </header>

      <section className="dashboard-entry-content">
        <p className="dashboard-eyebrow">YOUR WORKSPACE</p>

        <h1>
          Welcome{user?.name ? `, ${user.name}` : ""}.
        </h1>

        <p>
          You're signed in to Dozork. Your workspace is being
          prepared for the next stage of development.
        </p>

        <p className="dashboard-account-email">
          {user?.email}
        </p>

        {error && <p role="alert">{error}</p>}
      </section>
    </main>
  );
}
