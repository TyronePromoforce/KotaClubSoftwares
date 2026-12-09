// The church is in South Africa (SAST, UTC+2, no daylight saving), so admins enter
// local times and every date is shown in Africa/Johannesburg time.
export const TIME_ZONE = "Africa/Johannesburg";
const SAST_OFFSET = "+02:00";

/** "2026-12-20T09:00" from <input type="datetime-local"> → Date, read as SAST. */
export function parseLocalDateTime(value: string): Date | null {
  if (!value) return null;
  const date = new Date(`${value.length === 16 ? `${value}:00` : value}${SAST_OFFSET}`);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Date → "2026-12-20T09:00" in SAST, for pre-filling a datetime-local input. */
export function toLocalInputValue(date: Date | null): string {
  if (!date) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

const dayFormat = new Intl.DateTimeFormat("en-ZA", { timeZone: TIME_ZONE, weekday: "short", day: "numeric", month: "long", year: "numeric" });
const timeFormat = new Intl.DateTimeFormat("en-ZA", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const stampFormat = new Intl.DateTimeFormat("en-ZA", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatEventDate(startsAt: Date | null, endsAt: Date | null): string {
  if (!startsAt) return "To be announced";
  const start = `${dayFormat.format(startsAt)} · ${timeFormat.format(startsAt)}`;
  if (!endsAt) return start;
  const sameDay = dayFormat.format(startsAt) === dayFormat.format(endsAt);
  return sameDay ? `${start}–${timeFormat.format(endsAt)}` : `${start} – ${dayFormat.format(endsAt)}`;
}

export function formatStamp(date: Date): string {
  return stampFormat.format(date);
}
