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

export async function getLatestAIInsightsBySymbols(
  symbols: string[]
): Promise<Map<string, AIInsight>> {
  if (symbols.length === 0) {
    return new Map();
  }

  const db = await getDatabase();
  const insights = await db
    .collection<AIInsight>(COLLECTION_NAME)
    .find({
      assetSymbol: { $in: symbols },
      expiresAt: { $gt: new Date() },
    })
    .toArray();

  // Create map of symbol -> latest insight
  const insightMap = new Map<string, AIInsight>();
  for (const insight of insights) {
    const existing = insightMap.get(insight.assetSymbol);
    if (!existing || insight.generatedAt > existing.generatedAt) {
      insightMap.set(insight.assetSymbol, insight);
    }
  }

  return insightMap;
}
