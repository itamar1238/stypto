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
    <div className="mb-12">
      <div className="mb-6">
        <Text variant="body" color="muted" className="mb-2 text-sm">
          {name}
        </Text>
        <Text as="h1" variant="display">
          {symbol}
        </Text>
      </div>

      <div className="mb-8 flex items-baseline gap-4">
        <Text variant="numeric" className="text-4xl">
          $
          {price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
        <Text variant="numeric" color={changeColor} className="text-lg">
          {isPositive ? "+" : ""}
          {percentChange24h.toFixed(2)}%
        </Text>
      </div>

      <div className="flex gap-2">
        {timeframes.map((timeframe) => {
          const isSelected = selectedTimeframe === timeframe;
          return (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={
                isSelected
                  ? "px-3 py-1.5 text-xs rounded transition-all duration-200 bg-accent text-background shadow-sm"
                  : "px-3 py-1.5 text-xs rounded transition-all duration-200 text-muted hover:bg-foreground/5 hover:text-foreground"
              }
            >
              {timeframe}
            </button>
          );
        })}
      </div>
    </div>
  );
}
