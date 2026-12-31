import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../app/AuthProvider";
import "./Auth.css";

type AuthResponse = {
  message?: string;
  error?: string | { message?: string };
};

export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshSession } = useAuth();

  const isSignup = location.pathname === "/signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotMode, setForgotMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (forgotMode) {
      setLoading(true);

      try {
        const response = await fetch(
          "/api/auth/request-password-reset",
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email,
              redirectTo: `${window.location.origin}/reset-password`,
            }),
          }
        );

        const data = (await response.json().catch(() => ({}))) as AuthResponse;

        if (!response.ok) {
          const message =
            typeof data.error === "string"
              ? data.error
              : data.error?.message || data.message;

          throw new Error(
            message || "Unable to process your request. Please try again."
          );
        }

        setSuccess(true);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        setLoading(false);
      }

      return;
    }

    if (isSignup && password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        isSignup
          ? "/api/auth/sign-up/email"
          : "/api/auth/sign-in/email",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isSignup
              ? { name, email, password }
              : { email, password, rememberMe }
          ),
        }
      );

      const data = (await response.json().catch(() => ({}))) as AuthResponse;

      if (!response.ok) {
        const message =
          typeof data.error === "string"
            ? data.error
            : data.error?.message || data.message;

        throw new Error(
          message ||
            (isSignup
              ? "Unable to create your account. Please try again."
              : "Unable to sign in. Check your details and try again.")
        );
      }

      if (isSignup) {
        setSuccess(true);
        return;
      }

      const authenticated = await refreshSession();

      if (!authenticated) {
        throw new Error(
          "Sign-in was accepted, but we couldn't verify your session. Please try again."
        );
      }

      const state = location.state as
        | { from?: { pathname?: string } }
        | null;

      const requestedPath = state?.from?.pathname;

      const destination =
        requestedPath &&
        requestedPath.startsWith("/") &&
        !requestedPath.startsWith("//")
          ? requestedPath
          : "/dashboard";

      navigate(destination, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function returnToLogin() {
    setForgotMode(false);
    setSuccess(false);
    setError("");
  }

  return (
    <main className="auth-page">
      <header className="auth-topbar">
        <Link to="/" className="auth-brand">
          DOZORK<span>.</span>
        </Link>
        <span className="auth-security-label">ACCOUNT ACCESS</span>
      </header>

      <section className="auth-content">
        <div className="auth-card">
          <div className="auth-eyebrow">
            <span className="auth-indicator" />
            {forgotMode
              ? "PASSWORD RECOVERY"
              : isSignup
                ? "GET STARTED"
                : "WELCOME BACK"}
          </div>

          {success ? (
            <>
              <h1>Check your inbox.</h1>

              <p className="auth-description">
                {forgotMode
                  ? `If an account exists for ${email}, a password reset link will be sent to that address.`
                  : `Your account has been created. We attempted to send a verification email to ${email}. Email delivery is currently being configured, so if it doesn't arrive, we'll need to resolve that before you can verify your account.`}
              </p>

              <button
                type="button"
                className="auth-submit"
                onClick={returnToLogin}
              >
                Return to sign in
              </button>
            </>
          ) : (
            <>
              <h1>
                {forgotMode
                  ? "Reset your password."
                  : isSignup
                    ? "Create your account."
                    : "Sign in to Dozork."}
              </h1>

              <p className="auth-description">
                {forgotMode
                  ? "Enter the email address associated with your account. We'll send a recovery link if an account exists."
                  : isSignup
                    ? "Create your account and start building with Dozork."
                    : "Access your account and continue where you left off."}
              </p>

              <form className="auth-form" onSubmit={handleSubmit}>
                {isSignup && !forgotMode && (
                  <>
                    <label htmlFor="auth-name">Full name</label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                  </>
                )}

                <label htmlFor="auth-email">Email address</label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

                {!forgotMode && (
                  <>
                    <label htmlFor="auth-password">Password</label>
                    <div className="auth-password-field">
                      <input
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your password"
                        autoComplete={
                          isSignup ? "new-password" : "current-password"
                        }
                        minLength={8}
                        maxLength={128}
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? "HIDE" : "SHOW"}
                      </button>
                    </div>
                  </>
                )}

                {isSignup && !forgotMode && (
                  <>
                    <label htmlFor="auth-confirm-password">
                      Confirm password
                    </label>
                    <input
                      id="auth-confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      placeholder="Enter your password again"
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={128}
                      required
                    />
                    <p className="auth-hint">
                      Use at least 8 characters.
                    </p>
                  </>
                )}

                {!isSignup && !forgotMode && (
                  <div className="auth-options">
                    <label className="auth-remember">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) =>
                          setRememberMe(event.target.checked)
                        }
                      />
                      Remember me
                    </label>

                    <button
                      type="button"
                      className="auth-forgot-button"
                      onClick={() => {
                        setForgotMode(true);
                        setError("");
                        setSuccess(false);
                      }}
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {error && (
                  <p className="auth-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading
                    ? "Please wait..."
                    : forgotMode
                      ? "Send recovery link"
                      : isSignup
                        ? "Create account"
                        : "Sign in"}
                </button>
              </form>

              <div className="auth-switch">
                {forgotMode ? (
                  <button
                    type="button"
                    className="auth-forgot-button"
                    onClick={returnToLogin}
                  >
                    Back to sign in
                  </button>
                ) : isSignup ? (
                  <>
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                  </>
                ) : (
                  <>
                    New to Dozork?{" "}
                    <Link to="/signup">Create an account</Link>
                  </>
                )}
              </div>
            </>
          )}

          <div className="auth-card-footer">
            <Link to="/">← Back to Dozork</Link>
            <span>SECURE ACCOUNT ACCESS</span>
          </div>
        </div>

        <p className="auth-bottom-note">
          Your account security matters. Never share your password.
        </p>
      </section>
    </main>
  );
}
