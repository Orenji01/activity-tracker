import { fakerSV } from "@faker-js/faker";
import "dotenv/config";

import { participants, absences, activities } from "./schema.ts";
import { sql } from "drizzle-orm";
import { db } from "../index.ts";

try {
  await db.transaction(async (tx) => {
    await tx.execute(sql`
    TRUNCATE TABLE participants, activities, absences RESTART IDENTITY; 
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

    const participantIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const activityIds = [1, 2, 3, 4, 5, 6, 7, 8];

    await tx.insert(absences).values([
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Sjukdom",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Läkarbesök",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Sjukdom",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Familjeangelägenhet",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Förhinder på grund av arbete",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Transportproblem",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Personliga skäl",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Sjukdom",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Tandläkarebesök",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Tidigare inbokat möte",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Familjeangelägenhet",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Semester",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Transportproblem",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Personliga skäl",
      },
      {
        participantId: fakerSV.helpers.arrayElement(participantIds),
        activityId: fakerSV.helpers.arrayElement(activityIds),
        reason: "Skada",
      },
    ]);
  });
} catch (e) {
  console.error(e);
}
