export type EmailProvider = "brevo" | "resend";

export type EmailCategory = "routine" | "security";

export type EmailDeliveryStatus =
  | "sending"
  | "sent"
  | "failed"
  | "unknown";

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export interface EmailSendResult {
  success: boolean;
  provider: EmailProvider;
  messageId?: string;
  errorCode?: string;
}

export interface EmailProviderAdapter {
  readonly name: EmailProvider;

  send(
    message: EmailMessage,
    eventId: string
  ): Promise<EmailSendResult>;
}

export interface EmailDeliveryLog {
  id: string;
  eventId: string;
  emailType: EmailCategory;
  recipientHash: string;
  provider: EmailProvider;
  status: EmailDeliveryStatus;
  providerMessageId?: string;
  errorCode?: string;
  createdAt: number;
  updatedAt: number;
}

export interface EmailService {
  sendRoutine(message: EmailMessage): Promise<EmailSendResult>;

  sendSecurity(
    message: EmailMessage
  ): Promise<EmailSendResult>;
}
