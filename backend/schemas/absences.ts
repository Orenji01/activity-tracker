import * as z from "zod";

export const schema = z.object({
  participantId: z.int().positive(),
  activityId: z.int().positive(),
  reason: z.enum(["Sjuk", "Vab", "Annat"]),
  note: z.string().max(255).optional(),
});
