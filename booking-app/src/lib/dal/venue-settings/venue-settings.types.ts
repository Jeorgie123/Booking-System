import type { ObjectId } from "mongodb";

export interface VenueSettingsDB {
  _id?: ObjectId;
  venueId: string;
  createdAt: Date;
}
