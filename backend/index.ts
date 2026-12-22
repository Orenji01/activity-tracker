import express from "express";
import { db } from "./src/index.js";
import { sql } from "drizzle-orm";

const app = express();

app.use(express.json());

app.get("/api/health", async (req, res) => {
  await db.execute(sql`SELECT 1`);

  res.status(200).json({
    ok: true,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
