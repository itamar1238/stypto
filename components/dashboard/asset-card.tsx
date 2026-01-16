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
      <div className="space-y-4">
        {/* Symbol & Name */}
        <div>
          <Text variant="bodyLarge" className="font-semibold">
            {symbol}
          </Text>
          <Text variant="body" color="muted" className="mt-1">
            {name}
          </Text>
        </div>

        <Divider />

        {/* Price */}
        <div>
          <Text variant="numeric" className="text-2xl">
            $
            {price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
        </div>

        {/* % Change */}
        <div>
          <Text variant="numeric" color={changeColor}>
            {isPositive ? "+" : ""}
            {percentChange24h.toFixed(2)}%
          </Text>
        </div>

        {/* Sparkline */}
        {priceHistory.length > 0 && (
          <div className="pt-2">
            <MiniChart data={priceHistory} trend={trend} />
          </div>
        )}

        {/* AI Signal (subtle) */}
        {aiSignal && (
          <>
            <Divider />
            <div className="flex items-center justify-between">
              <Text variant="label" color="muted">
                Signal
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
