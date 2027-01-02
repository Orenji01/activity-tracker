import { fakerSV } from "@faker-js/faker";
import "dotenv/config";

import {
  participants,
  absences,
  activities,
  activityRegistrations,
} from "./schema.ts";
import { sql } from "drizzle-orm";
import { db } from "../index.ts";

try {
  await db.transaction(async (tx) => {
    await tx.execute(sql`
    TRUNCATE TABLE participants, activities, activity_registrations, absences RESTART IDENTITY; 
    `);

    await tx.insert(participants).values([
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
      { name: fakerSV.person.fullName(), city: fakerSV.location.city() },
    ]);

    await tx.insert(activities).values([
      {
        title: "Fotbollsträning",
        startsAt: new Date("2027-01-04T09:00:00+01:00"),
        endsAt: new Date("2027-01-04T10:30:00+01:00"),
      },
      {
        title: "Basketturnering",
        startsAt: new Date("2027-01-05T10:00:00+01:00"),
        endsAt: new Date("2027-01-05T13:00:00+01:00"),
      },
      {
        title: "Styrketräning",
        startsAt: new Date("2027-01-06T08:30:00+01:00"),
        endsAt: new Date("2027-01-06T09:30:00+01:00"),
      },
      {
        title: "Löpträning",
        startsAt: new Date("2027-01-07T07:00:00+01:00"),
        endsAt: new Date("2027-01-07T07:45:00+01:00"),
      },
      {
        title: "Simning",
        startsAt: new Date("2027-01-08T11:15:00+01:00"),
        endsAt: new Date("2027-01-08T12:15:00+01:00"),
      },
      {
        title: "Bordtennis",
        startsAt: new Date("2027-01-09T13:30:00+01:00"),
        endsAt: new Date("2027-01-09T14:15:00+01:00"),
      },
      {
        title: "Gruppvandring",
        startsAt: new Date("2027-01-10T09:30:00+01:00"),
        endsAt: new Date("2027-01-10T12:00:00+01:00"),
      },
      {
        title: "Volleyboll",
        startsAt: new Date("2027-01-11T15:00:00+01:00"),
        endsAt: new Date("2027-01-11T16:30:00+01:00"),
      },
    ]);

    await tx.insert(activityRegistrations).values([
      { participantId: 1, activityId: 1 },
      { participantId: 2, activityId: 1 },
      { participantId: 3, activityId: 1 },
      { participantId: 4, activityId: 2 },
      { participantId: 5, activityId: 2 },
      { participantId: 6, activityId: 2 },
      { participantId: 7, activityId: 3 },
      { participantId: 8, activityId: 3 },
      { participantId: 1, activityId: 4 },
      { participantId: 3, activityId: 4 },
      { participantId: 5, activityId: 5 },
      { participantId: 7, activityId: 5 },
      { participantId: 2, activityId: 6 },
      { participantId: 4, activityId: 7 },
      { participantId: 6, activityId: 8 },
    ]);

    await tx.insert(absences).values([
      { registrationId: 1, reason: "sjuk" },
      { registrationId: 2, reason: "vab" },
      {
        registrationId: 3,
        reason: "annat",
        note: "Läkarbesök",
      },
      { registrationId: 4, reason: "sjuk" },
      {
        registrationId: 5,
        reason: "annat",
        note: "Tandläkarbesök",
      },
    ]);
  });
} catch (e) {
  console.error(e);
}
