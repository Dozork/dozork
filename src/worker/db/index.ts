import type { Env } from "../types";

export function getDatabase(env: Env): D1Database {
  return env.DB;
}
