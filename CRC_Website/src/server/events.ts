import "server-only";
import { asc, desc, eq, sql } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { z } from "zod";
import { db } from "@/db/client";
import { events, type ChurchEvent } from "@/db/schema";
import { parseLocalDateTime } from "./time";

export const EVENTS_TAG = "events";

const localDateTime = z
  .string()
  .optional()
  .transform((v) => parseLocalDateTime(v ?? ""));

export const eventInput = z
  .object({
    title: z.string().trim().min(1, "Give the event a title.").max(120),
    description: z.string().trim().max(2000).default(""),
    startsAt: localDateTime,
    endsAt: localDateTime,
    location: z
      .string()
      .trim()
      .max(200)
      .optional()
      .transform((v) => v || null),
    published: z.boolean().default(false),
  })
  .refine((e) => !e.endsAt || e.startsAt, { message: "Add a start time before an end time.", path: ["endsAt"] })
  .refine((e) => !e.endsAt || !e.startsAt || e.endsAt > e.startsAt, {
    message: "The end must be after the start.",
    path: ["endsAt"],
  });

export type EventInput = z.input<typeof eventInput>;

/** Every published event. Cached until an admin changes events (tag "events"). */
export async function getPublishedEvents(): Promise<ChurchEvent[]> {
  "use cache";
  cacheTag(EVENTS_TAG);
  return db.select().from(events).where(eq(events.published, true));
}

/** Events that haven't finished yet: dated ones soonest first, then "to be announced". */
export function upcomingOnly(list: ChurchEvent[], now: Date): ChurchEvent[] {
  const dated = list
    .filter((e) => e.startsAt && (e.endsAt ?? e.startsAt) >= now)
    .sort((a, b) => a.startsAt!.getTime() - b.startsAt!.getTime());
  return [...dated, ...list.filter((e) => !e.startsAt)];
}

export async function listAllEvents(): Promise<ChurchEvent[]> {
  return db
    .select()
    .from(events)
    .orderBy(sql`${events.startsAt} IS NULL`, desc(events.startsAt), asc(events.title));
}

export async function getEvent(id: number) {
  return db.query.events.findFirst({ where: eq(events.id, id) });
}

export async function createEvent(input: EventInput) {
  const [row] = await db.insert(events).values(eventInput.parse(input)).returning();
  return row;
}

export async function updateEvent(id: number, input: EventInput) {
  await db
    .update(events)
    .set({ ...eventInput.parse(input), updatedAt: new Date() })
    .where(eq(events.id, id));
}

export async function setEventPublished(id: number, published: boolean) {
  await db.update(events).set({ published, updatedAt: new Date() }).where(eq(events.id, id));
}

export async function deleteEvent(id: number) {
  await db.delete(events).where(eq(events.id, id));
}
