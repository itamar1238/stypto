import { ObjectId } from "mongodb";
import { getDatabase } from "../client";

export interface AIInsightInputData {
  price: number;
  percentChange24h: number;
  volume24h: number;
  marketCap: number;
}

export interface AIInsight {
  _id: ObjectId;

  assetId: ObjectId;
  assetSymbol: string;

  signal: "bullish" | "bearish" | "neutral";
  confidence: number;
  reasoning: string;

  modelVersion: string;
  generatedAt: Date;

  inputData: AIInsightInputData;

  expiresAt: Date;
}

const COLLECTION_NAME = "aiInsights";

export async function getLatestAIInsight(
  assetId: ObjectId
): Promise<AIInsight | null> {
  const db = await getDatabase();
  const insight = await db
    .collection<AIInsight>(COLLECTION_NAME)
    .findOne(
      { assetId, expiresAt: { $gt: new Date() } },
      { sort: { generatedAt: -1 } }
    );
  return insight;
}

export async function getLatestAIInsightBySymbol(
  symbol: string
): Promise<AIInsight | null> {
  const db = await getDatabase();
  const insight = await db
    .collection<AIInsight>(COLLECTION_NAME)
    .findOne(
      { assetSymbol: symbol, expiresAt: { $gt: new Date() } },
      { sort: { generatedAt: -1 } }
    );
  return insight;
}
