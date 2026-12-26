import type { Env } from "../../types";

import type {
  EmailMessage,
  EmailProviderAdapter,
  EmailSendResult,
} from "../types";

interface BrevoResponse {
  messageId?: string;
}

export class BrevoEmailProvider
  implements EmailProviderAdapter
{
  readonly name = "brevo" as const;

  constructor(private readonly env: Env) {}

  async send(
    message: EmailMessage,
    eventId: string
  ): Promise<EmailSendResult> {
    const apiKey = this.env.BREVO_API_KEY;
    const senderEmail = this.env.EMAIL_FROM;

    if (!apiKey || !senderEmail) {
      return {
        success: false,
        provider: this.name,
        errorCode: "BREVO_NOT_CONFIGURED",
      };
    }

    const replyTo = message.replyTo || this.env.EMAIL_REPLY_TO;

    const payload = {
      sender: {
        name: "Dozork",
        email: senderEmail,
      },
      to: [
        {
          email: message.to,
        },
      ],
      subject: message.subject,
      htmlContent: message.html,
      ...(message.text
        ? { textContent: message.text }
        : {}),
      ...(replyTo
        ? { replyTo: { email: replyTo } }
        : {}),
      headers: {
        "X-Dozork-Event": eventId,
      },
    };

    try {
      const response = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": apiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = (await response
        .json()
        .catch(() => null)) as BrevoResponse | null;

      if (!response.ok) {
        return {
          success: false,
          provider: this.name,
          errorCode: `BREVO_HTTP_${response.status}`,
        };
      }

      return {
        success: true,
        provider: this.name,
        messageId: result?.messageId,
      };
    } catch {
      return {
        success: false,
        provider: this.name,
        errorCode: "BREVO_NETWORK_ERROR",
      };
    }
  }
}
