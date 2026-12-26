
export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;

  // Email provider credentials
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;

  // Sender configuration
  EMAIL_FROM?: string;
  EMAIL_REPLY_TO?: string;
}
