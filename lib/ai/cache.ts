import { ObjectId } from "mongodb";
import { getDatabase } from "../db/client";
import { AssetContext } from "./prompts";
import { generateInsight, MODEL_VERSION } from "./generate-insight";

/**
 * Cached AI Insight Document
 *
 * Stored in MongoDB with TTL expiration.
 */
export interface CachedInsight {
  _id: ObjectId;
  assetId: ObjectId;
  assetSymbol: string;

  signal: "buy" | "hold" | "sell";
  confidence: number;
  reasoning: string[];
  riskFactors: string[];

  modelVersion: string;
  generatedAt: Date;

  inputData: {
    price: number;
    percentChange24h: number;
    volume24h: number;
    marketCap: number;
  };

  expiresAt: Date;
}

const COLLECTION_NAME = "aiInsights";
const TTL_HOURS = 24;

/**
 * Get or generate AI insight for an asset.
 *
 * Checks cache first. Only generates if no valid cache exists.
 * This is the ONLY function that should be called to get insights.
 *
 * @param assetId MongoDB ObjectId of the asset
 * @param context Current market data for the asset
 * @returns Cached or freshly generated insight
 */
export async function getOrGenerateInsight(
  assetId: ObjectId,
  context: AssetContext
): Promise<CachedInsight> {
  // Check for valid cached insight
  const cached = await getCachedInsight(assetId);

  if (cached) {
    return cached;
  }

  // No valid cache - generate new insight
  return await generateAndCacheInsight(assetId, context);
}

/**
 * Check for valid cached insight.
 *
 * Returns null if:
 * - No insight exists
 * - Insight has expired
 *
 * @param assetId Asset to check
 * @returns Cached insight or null
 */
async function getCachedInsight(
  assetId: ObjectId
): Promise<CachedInsight | null> {
  const db = await getDatabase();

  const insight = await db.collection<CachedInsight>(COLLECTION_NAME).findOne(
    {
      assetId,
      expiresAt: { $gt: new Date() },
    },
    { sort: { generatedAt: -1 } }
  );

  return insight;
}

/**
 * Generate new AI insight and store in cache.
 *
 * @param assetId Asset to analyze
 * @param context Current market data
 * @returns Newly generated and cached insight
 */
async function generateAndCacheInsight(
  assetId: ObjectId,
  context: AssetContext
): Promise<CachedInsight> {
  // Generate insight via AI
  const aiOutput = await generateInsight(context);

  const now = new Date();
  const expiresAt = new Date(now.getTime() + TTL_HOURS * 60 * 60 * 1000);

  const cachedInsight: CachedInsight = {
    _id: new ObjectId(),
    assetId,
    assetSymbol: context.symbol,

    signal: aiOutput.signal,
    confidence: aiOutput.confidence,
    reasoning: aiOutput.reasoning,
    riskFactors: aiOutput.riskFactors,

    modelVersion: MODEL_VERSION,
    generatedAt: now,

    inputData: {
      price: context.price,
      percentChange24h: context.percentChange24h,
      volume24h: context.volume24h,
      marketCap: context.marketCap,
    },

    expiresAt,
  };

  const db = await getDatabase();
  await db.collection<CachedInsight>(COLLECTION_NAME).insertOne(cachedInsight);

  return cachedInsight;
}

/**
 * Create TTL index on MongoDB collection.
 *
 * Should be called once during app initialization.
 * MongoDB will automatically delete documents after expiration.
 */
export async function ensureTTLIndex(): Promise<void> {
  const db = await getDatabase();

  await db
    .collection(COLLECTION_NAME)
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
}
