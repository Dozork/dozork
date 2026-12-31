import { betterAuth } from "better-auth";
import type { Env } from "./types";
import { DozorkEmailService } from "./email/service";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function scheduleEmail(
  ctx: ExecutionContext,
  emailTask: ReturnType<DozorkEmailService["sendSecurity"]>,
  purpose: string
): void {
  ctx.waitUntil(
    emailTask
      .then((result) => {
        if (!result.success) {
          console.error(
            `[Dozork Auth] ${purpose} email delivery failed:`,
            result.provider,
            result.errorCode
          );
        }
      })
      .catch((error: unknown) => {
        console.error(
          `[Dozork Auth] ${purpose} email delivery error:`,
          error
        );
      })
  );
}

export function createAuth(env: Env, ctx: ExecutionContext) {
  if (!env.BETTER_AUTH_SECRET) {
    throw new Error("BETTER_AUTH_SECRET is not configured.");
  }

  if (!env.BETTER_AUTH_URL) {
    throw new Error("BETTER_AUTH_URL is not configured.");
  }

  const emailService = new DozorkEmailService(env);

  return betterAuth({
    database: env.DB,

    secret: env.BETTER_AUTH_SECRET,

    baseURL: env.BETTER_AUTH_URL,

    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
      revokeSessionsOnPasswordReset: true,
      resetPasswordTokenExpiresIn: 3600,

      sendResetPassword: async ({ user, url }) => {
        const safeUrl = escapeHtml(url);

        scheduleEmail(
          ctx,
          emailService.sendSecurity({
            to: user.email,
            subject: "Reset your Dozork password",
            text: `You requested a password reset for your Dozork account. Use this link to continue: ${url}\n\nIf you did not request this, ignore this email.`,
            html: `
              <!doctype html>
              <html>
                <body>
                  <h2>Reset your Dozork password</h2>
                  <p>We received a request to reset your password.</p>
                  <p>
                    <a href="${safeUrl}">Reset your password</a>
                  </p>
                  <p>If you did not request this, you can safely ignore this email.</p>
                </body>
              </html>
            `,
          }),
          "Password reset"
        );
      },
    },

    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: false,
      expiresIn: 3600,

      sendVerificationEmail: async ({ user, url }) => {
        const safeUrl = escapeHtml(url);

        scheduleEmail(
          ctx,
          emailService.sendSecurity({
            to: user.email,
            subject: "Verify your Dozork email address",
            text: `Welcome to Dozork. Verify your email address using this link: ${url}\n\nIf you did not create this account, you can ignore this email.`,
            html: `
              <!doctype html>
              <html>
                <body>
                  <h2>Welcome to Dozork</h2>
                  <p>Please verify your email address to secure your account.</p>
                  <p>
                    <a href="${safeUrl}">Verify email address</a>
                  </p>
                  <p>If you did not create this account, you can ignore this email.</p>
                </body>
              </html>
            `,
          }),
          "Email verification"
        );
      },
    },

    socialProviders: {
      ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
        ? {
            google: {
              clientId: env.GOOGLE_CLIENT_ID,
              clientSecret: env.GOOGLE_CLIENT_SECRET,
            },
          }
        : {}),

      ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
        ? {
            github: {
              clientId: env.GITHUB_CLIENT_ID,
              clientSecret: env.GITHUB_CLIENT_SECRET,
            },
          }
        : {}),
    },

    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },
  });
}
