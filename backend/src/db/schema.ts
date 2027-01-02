import { sql } from "drizzle-orm";
import {
  integer,
  pgTable,
  varchar,
  timestamp,
  check,
  unique,
} from "drizzle-orm/pg-core";

export const participants = pgTable("participants", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  city: varchar({ length: 255 }).notNull(),
});

export const activities = pgTable(
  "activities",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    title: varchar({ length: 255 }).notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  },
  (table) => [check("time_check1", sql`${table.endsAt} > ${table.startsAt}`)],
);

export const activityRegistrations = pgTable(
  "activity_registrations",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    participantId: integer("participant_id")
      .references(() => participants.id)
      .notNull(),
    activityId: integer("activity_id")
      .references(() => activities.id)
      .notNull(),
  },
  (t) => [unique().on(t.participantId, t.activityId)],
);

export const absences = pgTable("absences", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  registrationId: integer("registration_id")
    .references(() => activityRegistrations.id)
    .notNull()
    .unique(),
  reason: varchar({ length: 255 }).notNull(),
  note: varchar({ length: 255 }),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});
