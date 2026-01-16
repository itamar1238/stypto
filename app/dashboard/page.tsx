import { getCurrentUserId } from "@/lib/auth/session";
import { getUserFavorites } from "@/lib/db/models/user";
import { getAssetBySymbol, getAllAssets } from "@/lib/db/models/asset";
import { getLatestAIInsight } from "@/lib/db/models/ai-insight";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { Navigation } from "@/components/navigation";

export default async function DashboardPage() {
  const userId = await getCurrentUserId();

  if (!userId) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <p className="text-muted">Please log in to view your dashboard.</p>
        </div>
      </div>
    );
  }

  // Fetch user's favorites
  const favoriteSymbols = await getUserFavorites(userId);

  // Fetch favorite assets with live data
  const favoriteAssets = await Promise.all(
    favoriteSymbols.map(async (symbol) => {
      const asset = await getAssetBySymbol(symbol);
      if (!asset) return null;

      const insight = await getLatestAIInsight(asset._id);

      return {
        id: asset._id.toString(),
        symbol: asset.symbol,
        name: asset.name,
        price: asset.price.usd,
        change24h: asset.percentChange24h,
        marketCap: asset.marketCap,
        volume24h: asset.volume24h,
        aiSignal: insight?.signal as
          | "bullish"
          | "neutral"
          | "bearish"
          | undefined,
        aiConfidence: insight?.confidence,
        aiReasoning: insight?.reasoning,
      };
    })
  );

  const validFavorites = favoriteAssets.filter(
    (asset): asset is NonNullable<typeof asset> => asset !== null
  );

  // Fetch all assets for suggestions
  const allAssets = await getAllAssets();
  const suggestedAssets = allAssets
    .filter((asset) => !favoriteSymbols.includes(asset.symbol))
    .slice(0, 6)
    .map((asset) => ({
      id: asset._id.toString(),
      symbol: asset.symbol,
      name: asset.name,
      price: asset.price.usd,
      change24h: asset.percentChange24h,
    }));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <DashboardClient
        initialFavorites={validFavorites}
        suggestions={suggestedAssets}
        userId={userId.toString()}
      />
    </div>
  );
}
