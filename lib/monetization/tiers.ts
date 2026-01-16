/**
 * Tier Definitions
 *
 * Monetization constraints that make the product sellable.
 * All limits enforced server-side only.
 */

export type UserTier = "free" | "pro";

export interface TierLimits {
  /**
   * Maximum assets in watchlist
   */
  maxWatchlistAssets: number;

  /**
   * Maximum AI insights per day
   */
  maxAIInsightsPerDay: number;

  /**
   * AI insight cache TTL in hours
   */
  aiInsightTTLHours: number;

  /**
   * Access to historical insights
   */
  historicalInsightAccess: boolean;

  /**
   * Real-time AI generation (vs. cache-only)
   */
  realTimeAI: boolean;
}

export const TIER_LIMITS: Record<UserTier, TierLimits> = {
  free: {
    maxWatchlistAssets: 10,
    maxAIInsightsPerDay: 5,
    aiInsightTTLHours: 24,
    historicalInsightAccess: false,
    realTimeAI: false, // Free users only get cached insights
  },
  pro: {
    maxWatchlistAssets: 50,
    maxAIInsightsPerDay: Infinity, // Unlimited
    aiInsightTTLHours: 24 * 30, // 30 days
    historicalInsightAccess: true,
    realTimeAI: true, // Pro users can trigger fresh AI generation
  },
};

/**
 * Get limits for a user tier
 */
export function getLimitsForTier(tier: UserTier): TierLimits {
  return TIER_LIMITS[tier];
}

/**
 * Check if user has pro tier
 */
export function isProTier(tier: UserTier): boolean {
  return tier === "pro";
}

/**
 * Check if subscription is active for pro users
 */
export function isSubscriptionActive(
  tier: UserTier,
  subscriptionExpiresAt: Date | null
): boolean {
  if (tier === "free") {
    return false;
  }

  if (!subscriptionExpiresAt) {
    return false;
  }

  return subscriptionExpiresAt > new Date();
}
