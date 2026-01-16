import { notFound } from "next/navigation";
import { PriceHeader } from "@/components/asset/price-header";
import { StatisticsPanel } from "@/components/asset/statistics-panel";
import { AIInsightPanel } from "@/components/asset/ai-insight-panel";
import { NewsSection } from "@/components/asset/news-section";
import { getAssetBySymbol } from "@/lib/db/models/asset";
import { getLatestAIInsightBySymbol } from "@/lib/db/models/ai-insight";

interface PageProps {
  params: Promise<{ symbol: string }>;
}

export default async function AssetDetailPage({ params }: PageProps) {
  const { symbol } = await params;
  const normalizedSymbol = symbol.toUpperCase();

  // Fetch asset data
  const asset = await getAssetBySymbol(normalizedSymbol);

  if (!asset) {
    notFound();
  }

  // Fetch AI insight if available
  const aiInsight = await getLatestAIInsightBySymbol(normalizedSymbol);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        <PriceHeader
          symbol={asset.symbol}
          name={asset.name}
          price={asset.price.usd}
          percentChange24h={asset.percentChange24h}
        />

        <StatisticsPanel
          marketCap={asset.marketCap}
          volume24h={asset.volume24h}
          rank={asset.rank}
        />

        {aiInsight && (
          <AIInsightPanel
            signal={aiInsight.signal}
            confidence={aiInsight.confidence}
            reasoning={aiInsight.reasoning}
            generatedAt={aiInsight.generatedAt}
            modelVersion={aiInsight.modelVersion}
          />
        )}

        <NewsSection news={[]} />
      </div>
    </div>
  );
}
