import { Card, Text, Divider } from "@/components/ui";
import { MiniChart } from "./mini-chart";

interface AssetCardProps {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  priceHistory?: number[];
  aiSignal?: "bullish" | "bearish" | "neutral";
  aiConfidence?: number;
}

export function AssetCard({
  symbol,
  name,
  price,
  percentChange24h,
  priceHistory = [],
  aiSignal,
  aiConfidence,
}: AssetCardProps) {
  const isPositive = percentChange24h > 0;
  const isNegative = percentChange24h < 0;
  const changeColor = isPositive
    ? "positive"
    : isNegative
    ? "negative"
    : "muted";

  const trend = isPositive ? "up" : isNegative ? "down" : "neutral";

  return (
    <Card padding="md">
      <div className="space-y-3">
        {/* Symbol & Name */}
        <div>
          <Text variant="bodyLarge" className="font-semibold">
            {symbol}
          </Text>
          <Text variant="body" color="muted" className="text-sm">
            {name}
          </Text>
        </div>

        {/* Price & Change */}
        <div className="flex items-baseline gap-3">
          <Text variant="numeric" className="text-2xl">
            $
            {price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
          <Text variant="numeric" color={changeColor} className="text-base">
            {isPositive ? "+" : ""}
            {percentChange24h.toFixed(2)}%
          </Text>
        </div>

        {/* Sparkline */}
        {priceHistory.length > 0 && (
          <div className="pt-1">
            <MiniChart data={priceHistory} trend={trend} />
          </div>
        )}

        {/* AI Signal (subtle) */}
        {aiSignal && (
          <>
            <Divider />
            <div className="flex items-center justify-between pt-1">
              <Text variant="label" color="muted" className="text-xs">
                AI Signal
              </Text>
              <div className="flex items-center gap-2">
                <Text
                  variant="body"
                  color={
                    aiSignal === "bullish"
                      ? "positive"
                      : aiSignal === "bearish"
                      ? "negative"
                      : "muted"
                  }
                  className="text-sm capitalize"
                >
                  {aiSignal}
                </Text>
                {aiConfidence !== undefined && (
                  <Text variant="body" color="muted" className="text-xs">
                    {Math.round(aiConfidence * 100)}%
                  </Text>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
