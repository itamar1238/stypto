import { ObjectId } from "mongodb";
import { getDatabase } from "../client";

export interface WatchlistAsset {
  assetId: ObjectId;
  symbol: string;
  name: string;
  addedAt: Date;
  note: string | null;
}

export interface Watchlist {
  _id: ObjectId;
  userId: ObjectId;

  assets: WatchlistAsset[];

  createdAt: Date;
  updatedAt: Date;
}

const COLLECTION_NAME = "watchlists";

export async function getWatchlist(
  userId: ObjectId
): Promise<Watchlist | null> {
  const db = await getDatabase();
  const watchlist = await db
    .collection<Watchlist>(COLLECTION_NAME)
    .findOne({ userId });
  return watchlist;
}
