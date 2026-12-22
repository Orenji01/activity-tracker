import {
  integer,
  pgTable,
  varchar,
  date,
  timestamp,
} from "drizzle-orm/pg-core";

export const participants = pgTable("participants", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  municipality: varchar({ length: 255 }).notNull(),
});

export const activties = pgTable("activities", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
});

export const absences = pgTable("abscences", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  participantId: integer("participant_id").references(() => participants.id),
  activityId: integer("activity_id").references(() => activties.id),
  reason: varchar({ length: 255 }).notNull(),
  note: varchar({ length: 255 }),
  createdAt: timestamp({ withTimezone: true }).defaultNow(),
});
