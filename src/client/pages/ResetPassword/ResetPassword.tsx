import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./ResetPassword.css";

export function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("This reset link is invalid or missing. Please request a new one.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          newPassword: password,
          token,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to reset your password. Please request a new link."
        );
      }

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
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

  return (
    <main className="reset-page">
      <div className="reset-topbar">
        <Link to="/" className="reset-brand">
          DOZORK<span>.</span>
        </Link>
        <span className="reset-security-label">ACCOUNT SECURITY</span>
      </div>

      <section className="reset-content">
        <div className="reset-card">
          <div className="reset-eyebrow">
            <span className="reset-indicator" />
            PASSWORD RECOVERY
          </div>

          {success ? (
            <>
              <h1>Password updated.</h1>
              <p className="reset-description">
                Your password has been changed successfully. You can now sign
                in using your new password.
              </p>
              <Link to="/login" className="reset-submit">
                Continue to sign in
              </Link>
            </>
          ) : (
            <>
              <h1>Create a new password.</h1>
              <p className="reset-description">
                Choose a strong password to secure your Dozork account.
              </p>

              <form onSubmit={handleSubmit} className="reset-form">
                <label htmlFor="new-password">New password</label>
                <div className="reset-password-field">
                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>

                <label htmlFor="confirm-password">Confirm new password</label>
                <div className="reset-password-field">
                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Enter your password again"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>

                <p className="reset-hint">
                  Use at least 8 characters.
                </p>

                {error && (
                  <p className="reset-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="reset-submit"
                  disabled={loading || !token}
                >
                  {loading ? "Updating password..." : "Update password"}
                </button>
              </form>

              {!token && (
                <p className="reset-error" role="alert">
                  Your reset link is missing or invalid. Please request a new
                  password reset email.
                </p>
              )}
            </>
          )}

          <div className="reset-card-footer">
            <Link to="/">← Back to Dozork</Link>
            <span>SECURE ACCOUNT ACCESS</span>
          </div>
        </div>

        <p className="reset-bottom-note">
          Your security matters. Never share your password or reset link.
        </p>
      </section>
    </main>
  );
}
