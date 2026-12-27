
export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;

  // Better Auth
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_URL?: string;
  AUTH_SCHEMA_SETUP_TOKEN?: string;

  // OAuth credentials
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;

  // Email provider credentials
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;

  // Sender configuration
  EMAIL_FROM?: string;
  EMAIL_REPLY_TO?: string;
}
