import { Router } from "express";
import { db } from "../src/index.ts";
import { activities } from "../src/db/schema.ts";
import type { Request, Response } from "express";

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

  if (!result) {
    return res.status(404).json({
      message: "There are no activities available",
    });
  }

  return res.status(200).json(result);
});
