
import { cors } from "hono/cors";
import { Hono } from "hono";
import { getMigrations } from "better-auth/db/migration";
import { createAuth } from "./auth";
import type { Env } from "./types";

const app = new Hono<{ Bindings: Env }>();

app.use(
  "/api/internal/auth-schema-preview",
  cors({
    origin: "https://hoppscotch.io",
    allowMethods: ["POST", "OPTIONS"],
    allowHeaders: ["Authorization", "Content-Type"],
    maxAge: 600,
  })
);

function constantTimeEqual(left: string, right: string): boolean {
  let mismatch = left.length ^ right.length;
  const length = Math.max(left.length, right.length);

  for (let i = 0; i < length; i++) {
    mismatch |= (left.charCodeAt(i) || 0) ^ (right.charCodeAt(i) || 0);
  }

  return mismatch === 0;
}

// Health check
app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    service: "dozork",
    timestamp: new Date().toISOString(),
  });
});

// Protected, read-only Better Auth schema inspection
app.post("/api/internal/auth-schema-preview", async (c) => {
  const setupToken = c.env.AUTH_SCHEMA_SETUP_TOKEN?.trim();

  if (!setupToken) {
    return c.json({ error: "Not found." }, 404);
  }

  const authorization = c.req.header("Authorization") || "";
  const bearerMatch = authorization.match(/^Bearer\s+(.+)$/i);
  const suppliedToken = bearerMatch?.[1]?.trim() || "";
  const tokenMatches = constantTimeEqual(suppliedToken, setupToken);

 // Temporary diagnostics. Never log token values.
    console.warn("[Dozork] Auth schema token diagnostics", {
    secretConfigured: Boolean(c.env.AUTH_SCHEMA_SETUP_TOKEN),
    bearerHeaderPresent: Boolean(authorization),
    bearerHeaderParsed: Boolean(bearerMatch),
    suppliedTokenLength: suppliedToken.length,
    configuredTokenLength: setupToken.length,
    tokensMatch: tokenMatches,
  });

    if (!tokenMatches) {
    return c.json({ error: "Unauthorized." }, 401);
  }

  try {
    const auth = createAuth(c.env);
    const { toBeCreated, toBeAdded } = await getMigrations(auth.options);

    return c.json({
      status: "inspection_complete",
      changes: {
        tablesToCreate: toBeCreated.map((item) => item.table),
        tablesWithColumnsToAdd: toBeAdded.map((item) => item.table),
      },
      migrationApplied: false,
      message: "Inspection only. No database changes were applied.",
    });
  } catch (error) {
    console.error("[Dozork] Auth schema inspection failed:", error);

    return c.json(
      {
        error: "Schema inspection failed. Check Worker logs.",
      },
      500
    );
  }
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
