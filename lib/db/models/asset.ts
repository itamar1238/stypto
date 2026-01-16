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

export async function getAllAssets(): Promise<Asset[]> {
  const db = await getDatabase();
  const assets = await db
    .collection<Asset>(COLLECTION_NAME)
    .find({})
    .sort({ rank: 1 })
    .toArray();
  return assets;
}

export async function searchAssets(query: string): Promise<Asset[]> {
  if (!query || query.trim() === "") {
    return getAllAssets();
  }

  const db = await getDatabase();
  const searchTerm = query.trim().toUpperCase();

  const assets = await db
    .collection<Asset>(COLLECTION_NAME)
    .find({
      $or: [
        { symbol: { $regex: searchTerm, $options: "i" } },
        { name: { $regex: searchTerm, $options: "i" } },
      ],
    })
    .sort({ rank: 1 })
    .limit(50)
    .toArray();

  return assets;
}
