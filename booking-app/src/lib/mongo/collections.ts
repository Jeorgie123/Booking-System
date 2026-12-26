import type { Collection } from "mongodb";
import { getDb } from "@/lib/mongo";
import { COLLECTIONS } from "@/lib/mongo/collectionNames";
import type { VenueSettingsDB } from "@/lib/dal/venue-settings/venue-settings.types";

export async function getVenueSettingsCollection(): Promise<Collection<VenueSettingsDB>> {
  const db = await getDb();
  return db.collection<VenueSettingsDB>(COLLECTIONS.venueSettings);
}
