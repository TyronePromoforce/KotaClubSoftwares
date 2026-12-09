import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { ContactTopic } from "@/lib/contact-topics";

// The single source of truth for the database. Run `npm run db:generate` after
// changing anything here to create the matching migration in ./drizzle.

const createdAt = () =>
  integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`);

export { ContactTopic };

export const contactRequests = sqliteTable("contact_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone"),
  topic: text("topic", { enum: Object.values(ContactTopic) as [ContactTopic, ...ContactTopic[]] }).notNull(),
  message: text("message").notNull(),
  createdAt: createdAt(),
  clearedAt: integer("cleared_at", { mode: "timestamp" }),
  clearedBy: integer("cleared_by").references(() => adminUsers.id, { onDelete: "set null" }),
});

export const events = sqliteTable("events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  startsAt: integer("starts_at", { mode: "timestamp" }),
  endsAt: integer("ends_at", { mode: "timestamp" }),
  location: text("location"),
  published: integer("published", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: createdAt(),
});

export type ContactRequest = typeof contactRequests.$inferSelect;
export type ChurchEvent = typeof events.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
