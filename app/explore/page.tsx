import { Text } from "@/components/ui";
import { SearchBar } from "@/components/explore/search-bar";
import { AssetList } from "@/components/explore/asset-list";
import { searchAssets } from "@/lib/db/models/asset";
import { getLatestAIInsightsBySymbols } from "@/lib/db/models/ai-insight";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function ExplorePage({ searchParams }: PageProps) {
  const { q: query } = await searchParams;

  // Fetch assets based on search query
  const assetsData = await searchAssets(query || "");

  // Fetch AI insights for all assets (optional - won't break if none exist)
  const symbols = assetsData.map((asset) => asset.symbol);
  const insightsMap = await getLatestAIInsightsBySymbols(symbols);

  const assets = assetsData.map((asset) => {
    const insight = insightsMap.get(asset.symbol);
    return {
      symbol: asset.symbol,
      name: asset.name,
      price: asset.price.usd,
      percentChange24h: asset.percentChange24h,
      rank: asset.rank,
      aiSignal: insight?.signal,
      aiConfidence: insight?.confidence,
    };
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 lg:px-12">
        <header className="mb-12">
          <Text as="h1" variant="display">
            Explore
          </Text>
        </header>

        <SearchBar initialQuery={query} />

        <AssetList assets={assets} />
      </div>
    </div>
  );
}
