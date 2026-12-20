import { connection } from "next/server";
import { fail, ok } from "@/lib/http";
import { AppError } from "@/lib/errors";
import { getDb } from "@/lib/mongo";
import { createRouteLogger, type RouteLogger } from "@/utils/logger";
import { handleRouteError } from "@/utils/handleRouteError";

//is the app alive? Docker and monitoring will call it
export async function GET() {
  await connection();
  const log = createRouteLogger("health", "GET");
  try {
    const db = await checkDatabase(log);

    if (db !== "ok") {
      log.warn("HEALTH_DEGRADED", { db, durationMs: log.duration() });
      return fail("Database unavailable", 503, { db });
    }

    log.info("HEALTH_OK", { db, durationMs: log.duration() });
    return ok({ status: "ok", db });
  } catch (err) {
    if (err instanceof AppError) return fail(err.message, err.status);
    handleRouteError(err, log);
    return fail("Something went wrong", 500);
  }
}

async function checkDatabase(log: RouteLogger): Promise<"ok" | "error"> {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return "ok";
  } catch (err) {
    log.error("HEALTH_DB_ERROR", {
      error: err instanceof Error ? err.message : String(err),
    });
    return "error";
  }
}
