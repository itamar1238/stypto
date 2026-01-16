import { Navigation } from "@/components/navigation";
import { ExploreClient } from "@/components/explore/explore-client";
import { searchAssets } from "@/lib/db/models/asset";
import { getCurrentUserId } from "@/lib/auth/session";
import { getUserFavorites } from "@/lib/db/models/user";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function ExplorePage({ searchParams }: PageProps) {
  const { q: query } = await searchParams;

  // Fetch assets based on search query
  const assetsData = await searchAssets(query || "");

  // Get user's favorites
  const userId = await getCurrentUserId();
  const favoriteSymbols = userId ? await getUserFavorites(userId) : [];

  const assets = assetsData.map((asset) => ({
    id: asset._id.toString(),
    symbol: asset.symbol,
    name: asset.name,
    price: asset.price.usd,
    change24h: asset.percentChange24h,
    marketCap: asset.marketCap,
    volume24h: asset.volume24h,
    rank: asset.rank,
    isFavorite: favoriteSymbols.includes(asset.symbol),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ExploreClient initialAssets={assets} initialQuery={query || ""} />
    </div>
  );
}
