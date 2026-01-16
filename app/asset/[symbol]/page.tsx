import { PriceHeader } from "@/components/asset/price-header";
import { StatisticsPanel } from "@/components/asset/statistics-panel";
import { NewsSection } from "@/components/asset/news-section";

interface PageProps {
  params: { symbol: string };
}

export default function AssetDetailPage({ params }: PageProps) {
  const { symbol } = params;

  // Empty state - no data, just structure
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <PriceHeader
          symbol={symbol.toUpperCase()}
          name=""
          price={0}
          percentChange24h={0}
        />

        <StatisticsPanel marketCap={0} volume24h={0} rank={0} />

        <NewsSection news={[]} />
      </div>
    </div>
  );
}
