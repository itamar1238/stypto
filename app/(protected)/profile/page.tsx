import { Navigation } from "@/components/navigation";
import { ProfileClient } from "@/components/profile/profile-client";
import { requireAuth } from "@/lib/auth/session";
import { getUser, getUserFavorites } from "@/lib/db/models/user";
import { getAssetBySymbol, getAllAssets } from "@/lib/db/models/asset";
import { getLatestAIInsightBySymbol } from "@/lib/db/models/ai-insight";

export default async function ProfilePage() {
  const { userId } = await requireAuth();

  // Fetch user data
  const user = await getUser(userId);
  if (!user) {
    throw new Error("User not found");
  }

  // Fetch favorites with live data
  const favoriteSymbols = await getUserFavorites(userId);
  const watchlistAssets = await Promise.all(
    favoriteSymbols.map(async (symbol) => {
      const asset = await getAssetBySymbol(symbol);
      if (!asset) return null;

      const insight = await getLatestAIInsightBySymbol(symbol);

      return {
        id: asset._id.toString(),
        symbol: asset.symbol,
        name: asset.name,
        price: asset.price.usd,
        change24h: asset.percentChange24h,
        marketCap: asset.marketCap,
        volume24h: asset.volume24h,
        rank: asset.rank,
        aiSignal: insight?.signal as
          | "bullish"
          | "neutral"
          | "bearish"
          | undefined,
        aiConfidence: insight?.confidence,
      };
    })
  );

  const validWatchlist = watchlistAssets.filter(
    (asset): asset is NonNullable<typeof asset> => asset !== null
  );

  // Generate AI suggestions for watchlist
  const allAssets = await getAllAssets();

  // Get insights for top assets not in watchlist
  const potentialAssets = allAssets
    .filter((asset) => !favoriteSymbols.includes(asset.symbol))
    .slice(0, 10);

  const suggestedAssets = await Promise.all(
    potentialAssets.map(async (asset) => {
      const insight = await getLatestAIInsightBySymbol(asset.symbol);

      return {
        id: asset._id.toString(),
        symbol: asset.symbol,
        name: asset.name,
        price: asset.price.usd,
        change24h: asset.percentChange24h,
        aiSignal: insight?.signal as
          | "bullish"
          | "neutral"
          | "bearish"
          | undefined,
        aiConfidence: insight?.confidence,
        reasoning: insight?.reasoning,
      };
    })
  );

  // Filter to only show assets with positive AI signals
  const aiRecommendations = suggestedAssets
    .filter(
      (asset) => asset.aiSignal === "bullish" && (asset.aiConfidence ?? 0) > 0.6
    )
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ProfileClient
        user={{
          displayName: user.displayName,
          email: user.email,
          tier: user.tier,
          defaultCurrency: user.defaultCurrency,
          memberSince: user.createdAt,
        }}
        watchlist={validWatchlist}
        suggestions={aiRecommendations}
        userId={userId.toString()}
      />
    </div>
  );
}
