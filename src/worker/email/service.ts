import type { Env } from "../types";

import { BrevoEmailProvider } from "./providers/brevo";
import { ResendEmailProvider } from "./providers/resend";

import type {
  EmailCategory,
  EmailDeliveryStatus,
  EmailMessage,
  EmailProviderAdapter,
  EmailSendResult,
  EmailService,
} from "./types";

export class DozorkEmailService implements EmailService {
  private readonly brevo: EmailProviderAdapter;
  private readonly resend: EmailProviderAdapter;

  constructor(private readonly env: Env) {
    this.brevo = new BrevoEmailProvider(env);
    this.resend = new ResendEmailProvider(env);
  }

  async sendRoutine(
    message: EmailMessage
  ): Promise<EmailSendResult> {
    return this.sendWithFallback(
      message,
      "routine",
      this.brevo,
      this.resend
    );
  }

  async sendSecurity(
    message: EmailMessage
  ): Promise<EmailSendResult> {
    return this.sendWithFallback(
      message,
      "security",
      this.resend,
      this.brevo
    );
  }

  private async sendWithFallback(
    message: EmailMessage,
    category: EmailCategory,
    primary: EmailProviderAdapter,
    fallback: EmailProviderAdapter
  ): Promise<EmailSendResult> {
    const eventId = crypto.randomUUID();
    const recipientHash = await this.hashRecipient(message.to);

    const primaryResult = await primary.send(
      message,
      eventId
    );

    await this.logAttempt(
      eventId,
      category,
      recipientHash,
      primaryResult
    );

    if (primaryResult.success) {
      return primaryResult;
    }

    // Fallback is safe only when the primary was never configured
    // and therefore could not have accepted the email.
    const primaryNotConfigured =
      primaryResult.errorCode ===
      `${primary.name.toUpperCase()}_NOT_CONFIGURED`;

    if (!primaryNotConfigured) {
      return primaryResult;
    }

    const fallbackResult = await fallback.send(
      message,
      eventId
    );

    await this.logAttempt(
      eventId,
      category,
      recipientHash,
      fallbackResult
    );

    return fallbackResult;
  }

  private async hashRecipient(
    recipient: string
  ): Promise<string> {
    const normalized = recipient.trim().toLowerCase();

    const data = new TextEncoder().encode(normalized);
    const digest = await crypto.subtle.digest(
      "SHA-256",
      data
    );

    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  private async logAttempt(
    eventId: string,
    category: EmailCategory,
    recipientHash: string,
    result: EmailSendResult
  ): Promise<void> {
    const now = Date.now();

    let status: EmailDeliveryStatus;

    if (result.success) {
      status = "sent";
    } else if (
      result.errorCode?.includes("NETWORK_ERROR")
    ) {
      status = "unknown";
    } else {
      status = "failed";
    }

    try {
      await this.env.DB.prepare(
        `INSERT INTO email_delivery_logs (
          id,
          event_id,
          email_type,
          recipient_hash,
          provider,
          status,
          provider_message_id,
          error_code,
          created_at,
          updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          crypto.randomUUID(),
          eventId,
          category,
          recipientHash,
          result.provider,
          status,
          result.messageId ?? null,
          result.errorCode ?? null,
          now,
          now
        )
        .run();
    } catch (error) {
      // Logging failure must not turn a successful email
      // delivery into a failed email operation.
      console.error(
        "[Dozork Email] Delivery logging failed:",
        error
      );
    }
  }
}
