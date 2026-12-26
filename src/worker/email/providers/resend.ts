import type { Env } from "../../types";

import type {
  EmailMessage,
  EmailProviderAdapter,
  EmailSendResult,
} from "../types";

interface ResendResponse {
  id?: string;
}

export class ResendEmailProvider
  implements EmailProviderAdapter
{
  readonly name = "resend" as const;

  constructor(private readonly env: Env) {}

  async send(
    message: EmailMessage,
    eventId: string
  ): Promise<EmailSendResult> {
    const apiKey = this.env.RESEND_API_KEY;
    const senderEmail = this.env.EMAIL_FROM;

    if (!apiKey || !senderEmail) {
      return {
        success: false,
        provider: this.name,
        errorCode: "RESEND_NOT_CONFIGURED",
      };
    }

    const replyTo = message.replyTo || this.env.EMAIL_REPLY_TO;

    const payload = {
      from: `Dozork <${senderEmail}>`,
      to: [message.to],
      subject: message.subject,
      html: message.html,
      ...(message.text ? { text: message.text } : {}),
      ...(replyTo ? { reply_to: replyTo } : {}),
    };

    try {
      const response = await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": eventId,
          },
          body: JSON.stringify(payload),
        }
      );

      const result = (await response
        .json()
        .catch(() => null)) as ResendResponse | null;

      if (!response.ok) {
        return {
          success: false,
          provider: this.name,
          errorCode: `RESEND_HTTP_${response.status}`,
        };
      }

      return {
        success: true,
        provider: this.name,
        messageId: result?.id,
      };
    } catch {
      return {
        success: false,
        provider: this.name,
        errorCode: "RESEND_NETWORK_ERROR",
      };
    }
  }
}
