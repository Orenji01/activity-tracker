import type { Activity } from "./activities";
import type { Participant } from "./participants";

interface Absence {
  id: number;
  reason: string;
  note: string | null;
  createdAt: string;
  participant: Participant;
  activity: Activity;
}
