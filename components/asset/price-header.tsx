"use client";

import { useState } from "react";
import { Text } from "@/components/ui";

interface PriceHeaderProps {
  symbol: string;
  name: string;
  price: number;
  percentChange24h: number;
}

type Timeframe = "1D" | "1W" | "1M" | "3M" | "1Y";

export function PriceHeader({
  symbol,
  name,
  price,
  percentChange24h,
}: PriceHeaderProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("1D");

  const timeframes: Timeframe[] = ["1D", "1W", "1M", "3M", "1Y"];

  const isPositive = percentChange24h > 0;
  const isNegative = percentChange24h < 0;
  const changeColor = isPositive
    ? "positive"
    : isNegative
    ? "negative"
    : "muted";

  return (
    <div className="mb-8">
      <div className="mb-4">
        <Text variant="body" color="muted" className="mb-1">
          {name}
        </Text>
        <Text as="h1" variant="display">
          {symbol}
        </Text>
      </div>

      <div className="mb-6">
        <Text variant="numeric" className="text-4xl">
          $
          {price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
        <Text variant="numeric" color={changeColor} className="ml-4">
          {isPositive ? "+" : ""}
          {percentChange24h.toFixed(2)}%
        </Text>
      </div>

      <div className="flex gap-2">
        {timeframes.map((timeframe) => (
          <button
            key={timeframe}
            onClick={() => setSelectedTimeframe(timeframe)}
            className={`px-3 py-1 text-xs rounded-[4px] transition-colors ${
              selectedTimeframe === timeframe
                ? "bg-accent text-background"
                : "text-muted hover:bg-foreground/5"
            }`}
          >
            {timeframe}
          </button>
        ))}
      </div>
    </div>
  );
}
