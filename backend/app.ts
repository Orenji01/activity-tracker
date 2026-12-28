import express from "express";
import { absencesRouter } from "./routes/absences.ts";
import { participantsRouter } from "./routes/participants.ts";
import { activitiesRouter } from "./routes/activities.ts";
import { errorHandler } from "./errorHandler.ts";
import cors from "cors";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use("/api/absences", absencesRouter);
app.use("/api/participants", participantsRouter);
app.use("/api/activities", activitiesRouter);

app.use(errorHandler);

export default app;
