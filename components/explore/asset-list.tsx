import { Card, Text } from "@/components/ui";
import { AssetListItem } from "./asset-list-item";

interface Asset {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  rank: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
}

interface AssetListProps {
  assets: Asset[];
}

export function AssetList({ assets }: AssetListProps) {
  if (assets.length === 0) {
    return (
      <Card>
        <Text variant="body" color="muted">
          No assets found
        </Text>
      </Card>
    );
  }

  return (
    <Card padding="none">
      <div className="divide-y divide-border">
        {assets.map((asset) => (
          <AssetListItem
            key={asset.symbol}
            symbol={asset.symbol}
            name={asset.name}
            price={asset.price}
            percentChange24h={asset.percentChange24h}
            rank={asset.rank}
            aiSignal={asset.aiSignal}
            aiConfidence={asset.aiConfidence}
          />
        ))}
      </div>
    </Card>
  );
}
