import { ObjectId } from "mongodb";
import { getDatabase } from "../db/client";
import { UserTier, getLimitsForTier } from "./tiers";

/**
 * Usage Limit Enforcement
 *
 * Server-side only. All checks happen before allowing actions.
 */

/**
 * Check if user can add more assets to watchlist
 */
export async function canAddToWatchlist(
  userId: ObjectId,
  userTier: UserTier
): Promise<{ allowed: boolean; reason?: string }> {
  const limits = getLimitsForTier(userTier);
  const db = await getDatabase();

  const watchlist = await db.collection("watchlists").findOne({ userId });

  const currentCount = watchlist?.assets?.length ?? 0;

  if (currentCount >= limits.maxWatchlistAssets) {
    return {
      allowed: false,
      reason: `Maximum ${limits.maxWatchlistAssets} assets allowed on ${userTier} tier`,
    };
  }

  return { allowed: true };
}

/**
 * Check if user can request a new AI insight
 */
export async function canRequestAIInsight(
  userId: ObjectId,
  userTier: UserTier
): Promise<{ allowed: boolean; reason?: string; remaining?: number }> {
  const limits = getLimitsForTier(userTier);

  // Pro tier has unlimited
  if (limits.maxAIInsightsPerDay === Infinity) {
    return { allowed: true };
  }

  const db = await getDatabase();

  // Count insights generated today by this user
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const count = await db.collection("aiInsights").countDocuments({
    userId, // Note: We need to add userId to AIInsight schema for this to work
    generatedAt: { $gte: today },
  });

  const remaining = limits.maxAIInsightsPerDay - count;

  if (count >= limits.maxAIInsightsPerDay) {
    return {
      allowed: false,
      reason: `Daily limit of ${limits.maxAIInsightsPerDay} AI insights reached`,
      remaining: 0,
    };
  }

  return { allowed: true, remaining };
}

/**
 * Get user's current usage stats
 */
export async function getUserUsageStats(
  userId: ObjectId,
  userTier: UserTier
): Promise<{
  watchlistCount: number;
  watchlistLimit: number;
  aiInsightsToday: number;
  aiInsightsLimit: number | "unlimited";
}> {
  const limits = getLimitsForTier(userTier);
  const db = await getDatabase();

  // Get watchlist count
  const watchlist = await db.collection("watchlists").findOne({ userId });
  const watchlistCount = watchlist?.assets?.length ?? 0;

  // Get AI insights today
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const aiInsightsToday = await db.collection("aiInsights").countDocuments({
    userId,
    generatedAt: { $gte: today },
  });

  return {
    watchlistCount,
    watchlistLimit: limits.maxWatchlistAssets,
    aiInsightsToday,
    aiInsightsLimit:
      limits.maxAIInsightsPerDay === Infinity
        ? "unlimited"
        : limits.maxAIInsightsPerDay,
  };
}

/**
 * Exception class for limit violations
 */
export class LimitExceededError extends Error {
  constructor(
    message: string,
    public tier: UserTier,
    public limitType: "watchlist" | "ai-insights"
  ) {
    super(message);
    this.name = "LimitExceededError";
  }
}

/**
 * Enforce watchlist limit (throws if exceeded)
 */
export async function enforceWatchlistLimit(
  userId: ObjectId,
  userTier: UserTier
): Promise<void> {
  const check = await canAddToWatchlist(userId, userTier);

  if (!check.allowed) {
    throw new LimitExceededError(
      check.reason ?? "Watchlist limit exceeded",
      userTier,
      "watchlist"
    );
  }
}

/**
 * Enforce AI insight limit (throws if exceeded)
 */
export async function enforceAIInsightLimit(
  userId: ObjectId,
  userTier: UserTier
): Promise<void> {
  const check = await canRequestAIInsight(userId, userTier);

  if (!check.allowed) {
    throw new LimitExceededError(
      check.reason ?? "AI insight limit exceeded",
      userTier,
      "ai-insights"
    );
  }
}
