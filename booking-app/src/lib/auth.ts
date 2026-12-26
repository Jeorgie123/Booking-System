import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import type { Db, MongoClient } from "mongodb";
import { getClient, getDb } from "@/lib/mongo";

export const ROLES = ["customer", "staff", "admin"] as const;
export type Role = (typeof ROLES)[number];

function createAuth(db: Db, client: MongoClient) {
  return betterAuth({
    database: mongodbAdapter(db, { client }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
    user: {
      additionalFields: {
        role: {
          type: [...ROLES],
          required: false,
          defaultValue: "customer",
          input: false,
        },
      },
    },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;

declare global {
  var _auth: Promise<Auth> | undefined;
}

export function getAuth(): Promise<Auth> {
  globalThis._auth ??= Promise.all([getDb(), getClient()])
    .then(([db, client]) => createAuth(db, client))
    .catch((err) => {
      globalThis._auth = undefined;
      throw err;
    });
  return globalThis._auth;
}
