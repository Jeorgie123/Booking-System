import { getAuth } from "@/lib/auth";
import { fail } from "@/lib/http";
import { createRouteLogger } from "@/utils/logger";
import { handleRouteError } from "@/utils/handleRouteError";

async function handler(req: Request) {
  const log = createRouteLogger("auth", req.method);
  try {
    const auth = await getAuth();
    return await auth.handler(req);
  } catch (err) {
    handleRouteError(err, log);
    return fail("Something went wrong", 500);
  }
}

export { handler as GET, handler as POST };
