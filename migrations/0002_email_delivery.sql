CREATE TABLE email_delivery_logs (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  email_type TEXT NOT NULL
    CHECK(email_type IN ('routine', 'security')),
  recipient_hash TEXT NOT NULL,
  provider TEXT NOT NULL
    CHECK(provider IN ('brevo', 'resend')),
  status TEXT NOT NULL
    CHECK(status IN ('sending', 'sent', 'failed', 'unknown')),
  provider_message_id TEXT,
  error_code TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX idx_email_logs_event
ON email_delivery_logs(event_id);

CREATE INDEX idx_email_logs_created
ON email_delivery_logs(created_at);

CREATE INDEX idx_email_logs_status
ON email_delivery_logs(status);
