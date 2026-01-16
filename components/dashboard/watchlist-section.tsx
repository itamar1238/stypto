import { Card, Text } from "@/components/ui";
import { AssetCard } from "./asset-card";

interface WatchlistAsset {
  assetId: string;
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
}

interface WatchlistSectionProps {
  assets: WatchlistAsset[];
}

export function WatchlistSection({ assets }: WatchlistSectionProps) {
  return (
    <section>
      <div className="mb-4">
        <Text variant="label" color="muted">
          Watchlist
        </Text>
      </div>

      {assets.length === 0 ? (
        <Card>
          <Text variant="body" color="muted">
            No assets tracked
          </Text>
        </Card>
      ) : (
        <div className="space-y-3">
          {assets.map((asset) => (
            <AssetCard
              key={asset.assetId}
              symbol={asset.symbol}
              name={asset.name}
              price={asset.price}
              percentChange24h={asset.percentChange24h}
              aiSignal={
                asset.aiSignal === "buy"
                  ? "bullish"
                  : asset.aiSignal === "sell"
                  ? "bearish"
                  : asset.aiSignal === "hold"
                  ? "neutral"
                  : undefined
              }
              aiConfidence={asset.aiConfidence}
            />
          ))}
        </div>
      )}
    </section>
  );
}
