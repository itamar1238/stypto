import { Text } from "@/components/ui";
import Link from "next/link";

interface AssetListItemProps {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
  rank: number;
}

export function AssetListItem({
  symbol,
  name,
  price,
  percentChange24h,
  rank,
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
      className="block transition-colors hover:bg-foreground/5"
    >
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Rank + Symbol + Name */}
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <Text variant="body" color="muted" className="w-8 text-right">
              {rank}
            </Text>
            <div className="min-w-0">
              <Text variant="body" className="font-semibold">
                {symbol}
              </Text>
              <Text variant="body" color="muted" className="truncate">
                {name}
              </Text>
            </div>
          </div>

          {/* Right: Price + Change */}
          <div className="flex items-center gap-6 text-right">
            <Text variant="numeric" className="min-w-[100px]">
              $
              {price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
            <Text
              variant="numeric"
              color={changeColor}
              className="min-w-[80px]"
            >
              {isPositive ? "+" : ""}
              {percentChange24h.toFixed(2)}%
            </Text>
          </div>
        </div>
      </div>
    </Link>
  );
}
