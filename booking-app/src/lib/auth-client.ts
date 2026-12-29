//lib/auth.ts runs on the server. It has the database and the secret, and must never reach the browser.
//lib/auth-client.ts runs in the browser.
// It only knows how to call your /api/auth/... URLs. Under the hood it does what your Invoke-RestMethod test did.

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { Auth } from "@/lib/auth";

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<Auth>()],
});
