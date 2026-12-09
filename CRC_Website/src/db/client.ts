import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// A local file by default; point DATABASE_URL at libsql://… (plus DATABASE_AUTH_TOKEN)
// to use hosted Turso instead — no other code changes needed.
const url = process.env.DATABASE_URL ?? "file:./data/crc.db";

// libSQL can create the file but not its folder; a fresh checkout or build has no ./data yet.
if (url.startsWith("file:")) mkdirSync(path.dirname(url.slice("file:".length)), { recursive: true });

const globalForDb = globalThis as unknown as { libsql?: ReturnType<typeof createClient> };

const client = globalForDb.libsql ?? createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN });
if (process.env.NODE_ENV !== "production") globalForDb.libsql = client;

export const db = drizzle(client, { schema });
