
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

function redactEnvironmentValues(
  message: string,
  env: Env,
  suppliedToken: string
): string {
  let safeMessage = message;

  const sensitiveValues = [
    suppliedToken,
    ...Object.values(env).filter(
      (value): value is string =>
        typeof value === "string" && value.length >= 4
    ),
  ];

  for (const value of sensitiveValues) {
    if (value) {
      safeMessage = safeMessage.replaceAll(value, "[REDACTED]");
    }
  }

  return safeMessage.slice(0, 1000);
}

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

// Protected, read-only Better Auth schema inspection
app.post("/api/internal/auth-schema-preview", async (c) => {
  const setupToken = c.env.AUTH_SCHEMA_SETUP_TOKEN?.trim();

  if (!setupToken) {
    return c.json({ error: "Not found." }, 404);
  }

  const authorization = c.req.header("Authorization") || "";
  const bearerMatch = authorization.match(/^Bearer\s+(.+)$/i);
  const suppliedToken = bearerMatch?.[1]?.trim() || "";

  if (!constantTimeEqual(suppliedToken, setupToken)) {
    return c.json({ error: "Unauthorized." }, 401);
  }

  let stage:
    | "auth_initialization"
    | "schema_inspection"
    | "sql_compilation" = "auth_initialization";

  try {
    const auth = createAuth(c.env);

    stage = "schema_inspection";

    const {
      toBeCreated,
      toBeAdded,
      compileMigrations,
    } = await getMigrations(auth.options);

    stage = "sql_compilation";

    const migrationSql = await compileMigrations();

    return c.json(
      {
        status: "inspection_complete",
        changes: {
          tablesToCreate: toBeCreated.map((item) => item.table),
          tablesWithColumnsToAdd: toBeAdded.map(
            (item) => item.table
          ),
        },
        migrationSql,
        migrationApplied: false,
        message:
          "SQL generated for review only. No database changes were applied.",
      },
      200,
      { "Cache-Control": "no-store" }
    );
  } catch (error) {
    const errorName =
      error instanceof Error ? error.name : "UnknownError";

    const errorMessage =
      error instanceof Error ? error.message : String(error);

    const safeMessage = redactEnvironmentValues(
      errorMessage,
      c.env,
      suppliedToken
    );

    console.error("[Dozork] Auth schema inspection failed", {
      stage,
      errorName,
    });

    return c.json(
      {
        error: "Schema inspection failed.",
        diagnostic: {
          stage,
          errorName,
          message: safeMessage,
        },
        migrationApplied: false,
      },
      500,
      { "Cache-Control": "no-store" }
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
