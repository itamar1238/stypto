import { Text } from "@/components/ui";
import Link from "next/link";

interface AssetListItemProps {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  rank: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
}

export function AssetListItem({
  symbol,
  name,
  price,
  percentChange24h,
  rank,
  aiSignal,
  aiConfidence,
}: AssetListItemProps) {
  const isPositive = percentChange24h > 0;
  const isNegative = percentChange24h < 0;
  const changeColor = isPositive
    ? "positive"
    : isNegative
    ? "negative"
    : "muted";

  return (
    <Link
      href={`/asset/${symbol.toLowerCase()}`}
      className="block transition-colors hover:bg-foreground/[0.02]"
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Left: Rank + Symbol + Name */}
          <div className="flex items-center gap-6 min-w-0 flex-1">
            <Text
              variant="body"
              color="muted"
              className="w-6 text-right text-sm tabular-nums"
            >
              {rank}
            </Text>
            <div className="min-w-0">
              <Text variant="body" className="font-semibold">
                {symbol}
              </Text>
              <Text variant="body" color="muted" className="text-sm truncate">
                {name}
              </Text>
            </div>
          </div>

          {/* Right: Price + Change + AI Signal */}
          <div className="flex items-center gap-8 text-right">
            <Text variant="numeric" className="min-w-[110px] text-base">
              $
              {price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
            <Text
              variant="numeric"
              color={changeColor}
              className="min-w-[70px] text-sm"
            >
              {isPositive ? "+" : ""}
              {percentChange24h.toFixed(2)}%
            </Text>
            {aiSignal && (
              <div className="min-w-[65px]">
                <Text
                  variant="body"
                  color={
                    aiSignal === "bullish"
                      ? "positive"
                      : aiSignal === "bearish"
                      ? "negative"
                      : "muted"
                  }
                  className="text-xs capitalize"
                >
                  {aiSignal}
                </Text>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
