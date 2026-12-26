import { Router } from "express";
import { db } from "../src/index.ts";
import { participants } from "../src/db/schema.ts";
import type { Request, Response } from "express";

export const participantsRouter = Router();

participantsRouter.get("/", async (_req: Request, res: Response) => {
  const result = await db
    .select({
      id: participants.id,
      name: participants.name,
      city: participants.city,
    })
    .from(participants);

  if (!result) {
    return res.status(404).json({
      message: "There are no participants available",
    });
  }

  return res.status(200).json(result);
});
