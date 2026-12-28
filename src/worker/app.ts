
import { Hono } from "hono";
import { createAuth } from "./auth";
import type { Env } from "./types";

const app = new Hono<{ Bindings: Env }>();

// Health check
app.get("/api/health", (c) => {
  return c.json(
    {
      status: "ok",
      service: "dozork",
      timestamp: new Date().toISOString(),
    },
    200,
    { "Cache-Control": "no-store" }
  );
});

// Better Auth handler
app.all("/api/auth/*", (c) => {
  const auth = createAuth(c.env, c.executionCtx);
  return auth.handler(c.req.raw);
});

// API fallback and frontend asset handling
app.all("*", async (c) => {
  const pathname = new URL(c.req.url).pathname;

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return c.json(
      {
        error: {
          code: "NOT_FOUND",
          message: "API route not found.",
        },
      },
      404
    );
  }

  return c.env.ASSETS.fetch(c.req.raw);
});

// Central error handler
app.onError((error, c) => {
  console.error("[Dozork API] Unhandled error:", error);

  return c.json(
    {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
      },
    },
    500
  );
});

export default app;
