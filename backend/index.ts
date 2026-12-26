import app from "./app.ts";
import { db } from "./src/index.ts";
import { sql } from "drizzle-orm";

app.get("/api/health", async (_req, res) => {
  await db.execute(sql`SELECT 1`);

  res.status(200).json({
    ok: true,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
