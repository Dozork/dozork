import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export function ProtectedRoute() {
  const { status, refreshSession } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <main className="protected-loading">
        <p>Checking your session...</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="protected-loading">
        <p>We couldn't verify your session.</p>
        <button type="button" onClick={() => void refreshSession()}>
          Try again
        </button>
      </main>
    );
  }

  if (status !== "authenticated") {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
