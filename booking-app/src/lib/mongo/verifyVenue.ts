import type { Db } from "mongodb";
import type { VenueSettingsDB } from "@/lib/dal/venue-settings/venue-settings.types";
import { COLLECTIONS } from "@/lib/mongo/collectionNames";

declare global {
  var _venueCheck: Promise<void> | undefined;
}

export function verifyVenue(db: Db): Promise<void> {
  globalThis._venueCheck ??= checkVenue(db).catch((err) => {
    globalThis._venueCheck = undefined;
    throw err;
  });
  return globalThis._venueCheck;
}

async function checkVenue(db: Db): Promise<void> {
  const venueId = process.env.VENUE_ID;
  if (!venueId) throw new Error("VENUE_ID is not set");

  const settings = db.collection<VenueSettingsDB>(COLLECTIONS.venueSettings);
  const existing = await settings.findOne({});

  if (!existing) {
    await settings.insertOne({ venueId, createdAt: new Date() });
    return;
  }

  if (existing.venueId !== venueId) {
    throw new Error(
      `VENUE_ID mismatch: this database belongs to "${existing.venueId}" but VENUE_ID is "${venueId}"`,
    );
  }
}
