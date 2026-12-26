import * as z from "zod";

export const Absence = z.object({
  participantId: z.int().positive(),
  activityId: z.int().positive(),
  reason: z.enum(["Sjuk", "Vab", "Annat"]),
  note: z.string().max(255).optional(),
});
