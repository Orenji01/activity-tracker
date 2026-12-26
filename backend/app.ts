import express from "express";
import { absencesRouter } from "./routes/absences.ts";

const app = express();

app.use(express.json());
app.use("/api/absences", absencesRouter);

export default app;
