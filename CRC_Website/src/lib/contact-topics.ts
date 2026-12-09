// Shared by the public form (browser) and the database schema (server).
export const ContactTopic = {
  Question: "question",
  Prayer: "prayer",
  Visit: "visit",
  Serving: "serving",
} as const;
export type ContactTopic = (typeof ContactTopic)[keyof typeof ContactTopic];
