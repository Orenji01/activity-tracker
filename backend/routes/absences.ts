import { Router } from "express";
import { db } from "../src/index.ts";
import { absences, participants, activities } from "../src/db/schema.ts";
import { eq } from "drizzle-orm";
import type { Request, Response } from "express";
import { schema } from "../schemas/absences.ts";

export const absencesRouter = Router();

absencesRouter.get("/", async (req: Request, res: Response) => {
  const result = await db
    .select({
      id: absences.id,
      reason: absences.reason,
      note: absences.note,
      createdAt: absences.createdAt,
      participant: { id: participants.id, name: participants.name },
      activity: {
        id: activities.id,
        title: activities.title,
        startsAt: activities.startsAt,
      },
    })
    .from(absences)
    .innerJoin(participants, eq(absences.participantId, participants.id))
    .innerJoin(activities, eq(absences.activityId, activities.id));

  return res.status(200).json(result);
});

absencesRouter.get("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  const absencesId = Number(id);

  if (!Number.isSafeInteger(absencesId) || absencesId <= 0) {
    return res.status(400).json({
      message: "The id must be a positive integer",
    });
  }

  const result = await db
    .select({
      id: absences.id,
      reason: absences.reason,
      note: absences.note,
      createdAt: absences.createdAt,
      participant: { id: participants.id, name: participants.name },
      activity: {
        id: activities.id,
        title: activities.title,
        startsAt: activities.startsAt,
      },
    })
    .from(absences)
    .innerJoin(participants, eq(absences.participantId, participants.id))
    .innerJoin(activities, eq(absences.activityId, activities.id));

  const absence = result[0];

  if (absence === undefined) {
    return res.status(404).json({
      message: "The reported absence is not available",
    });
  }

  return res.status(200).json(absence);
});

absencesRouter.post("/", async (req: Request, res: Response) => {
  const request = schema.safeParse(req.body);

  if (!request.success) {
    return res.status(400).json(request.error);
  } else {
    const result = await db.insert(absences).values({
      participantId: request.data.participantId,
      activityId: request.data.activityId,
      reason: request.data.reason,
      note: request.data.note,
    });

    return res.status(201).json(result);
  }
});
