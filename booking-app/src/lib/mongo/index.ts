import { MongoClient } from "mongodb";
import { verifyVenue } from "@/lib/mongo/verifyVenue";

declare global {
  var _mongo: Promise<MongoClient> | undefined;
}

export function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  globalThis._mongo ??= new MongoClient(uri, {
    maxPoolSize: 20,
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((err) => {
      globalThis._mongo = undefined;
      throw err;
    });

  return globalThis._mongo;
}

export async function getDb() {
  const dbName = process.env.MONGODB_DB;
  if (!dbName) throw new Error("MONGODB_DB is not set");

  const client = await getClient();
  const db = client.db(dbName);
  await verifyVenue(db);
  return db;
}
