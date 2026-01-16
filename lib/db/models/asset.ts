import { ObjectId } from "mongodb";
import { getDatabase } from "../client";

export interface Asset {
  _id: ObjectId;

  symbol: string;
  name: string;

  price: {
    usd: number;
    updatedAt: Date;
  };
  marketCap: number;
  volume24h: number;
  percentChange24h: number;

  logo: string | null;
  rank: number;

  lastFetchedAt: Date;
}

const COLLECTION_NAME = "assets";

export async function getAssetsByIds(assetIds: ObjectId[]): Promise<Asset[]> {
  const db = await getDatabase();
  const assets = await db
    .collection<Asset>(COLLECTION_NAME)
    .find({ _id: { $in: assetIds } })
    .toArray();
  return assets;
}

export async function getAssetBySymbol(symbol: string): Promise<Asset | null> {
  const db = await getDatabase();
  const asset = await db.collection<Asset>(COLLECTION_NAME).findOne({ symbol });
  return asset;
}
