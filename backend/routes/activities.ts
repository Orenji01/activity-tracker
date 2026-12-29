import { Router } from "express";
import { db } from "../src/index.ts";
import { activities } from "../src/db/schema.ts";
import type { Request, Response } from "express";
import { eq } from "drizzle-orm";

export const activitiesRouter = Router();

activitiesRouter.get("/", async (_req: Request, res: Response) => {
  const result = await db
    .select({
      id: activities.id,
      title: activities.title,
      startsAt: activities.startsAt,
      endsAt: activities.endsAt,
    })
    .from(activities);

  return res.status(200).json(result);
});

activitiesRouter.get("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  const activityId = Number(id);

  if (!Number.isSafeInteger(activityId) || activityId <= 0) {
    return res.status(400).json({
      message: "The id must be a positive integer",
    });
  }

  const result = await db
    .select({
      id: activities.id,
      title: activities.title,
      startsAt: activities.startsAt,
      endsAt: activities.endsAt,
    })
    .from(activities)
    .where(eq(activities.id, activityId));

  const activity = result[0];

  if (activity === undefined) {
    return res.status(404).json({
      message: "The activity is not available",
    });
  }

  return res.status(200).json(activity);
});
