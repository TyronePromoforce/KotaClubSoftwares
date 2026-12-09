import path from "node:path";
import { count } from "drizzle-orm";
import { migrate } from "drizzle-orm/libsql/migrator";
import { db } from "@/db/client";
import { adminUsers } from "@/db/schema";
import { createAdmin } from "./admins";
import { purgeOldClearedRequests } from "./contacts";

const DAY_MS = 24 * 60 * 60 * 1000;

// The first admin comes from ADMIN_EMAIL / ADMIN_PASSWORD, and only while no admin exists.
async function bootstrapFirstAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const [{ total }] = await db.select({ total: count() }).from(adminUsers);
  if (total > 0) return;
  await createAdmin({ name: process.env.ADMIN_NAME ?? "Administrator", email, password });
  console.log(`[startup] Created first admin ${email}. Remove ADMIN_PASSWORD from the environment now.`);
}

export async function runStartupTasks() {
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
  await bootstrapFirstAdmin();

  const purge = async () => {
    const removed = await purgeOldClearedRequests();
    if (removed > 0) console.log(`[startup] Deleted ${removed} contact request(s) cleared over 90 days ago.`);
  };
  await purge();
  setInterval(() => void purge().catch((err) => console.error("[purge] failed", err)), DAY_MS).unref();
}
