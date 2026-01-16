"use client";

import { useState, useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

interface FavoriteAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
  aiReasoning?: string;
}

interface SuggestedAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

interface DashboardClientProps {
  initialFavorites: FavoriteAsset[];
  suggestions: SuggestedAsset[];
  userId: string;
}

export function DashboardClient({
  initialFavorites,
  suggestions,
}: DashboardClientProps) {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteAsset[]>(initialFavorites);
  const [optimisticFavorites, setOptimisticFavorites] =
    useOptimistic(favorites);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleToggleFavorite = async (
    symbol: string,
    action: "add" | "remove"
  ) => {
    setIsLoading(symbol);

    try {
      if (action === "remove") {
        // Optimistic update
        setOptimisticFavorites(favorites.filter((f) => f.symbol !== symbol));

        const response = await fetch(`/api/user/favorites?symbol=${symbol}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("Failed to remove favorite");

        // Update actual state
        setFavorites((prev) => prev.filter((f) => f.symbol !== symbol));
      } else {
        const response = await fetch("/api/user/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symbol }),
        });

        if (!response.ok) throw new Error("Failed to add favorite");

        // Refresh to get full asset data
        window.location.reload();
      }
    } catch (error) {
      console.error("Toggle favorite error:", error);
      // Revert optimistic update
      setOptimisticFavorites(favorites);
    } finally {
      setIsLoading(null);
    }
  };

  const getSignalColor = (signal?: "bullish" | "neutral" | "bearish") => {
    if (signal === "bullish") return "text-positive";
    if (signal === "bearish") return "text-negative";
    return "text-muted";
  };

  const getSignalBg = (signal?: "bullish" | "neutral" | "bearish") => {
    if (signal === "bullish") return "bg-positive/10 border-positive/20";
    if (signal === "bearish") return "bg-negative/10 border-negative/20";
    return "bg-muted/10 border-muted/20";
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-3">
          Your Portfolio
        </h1>
        <p className="text-muted">
          {optimisticFavorites.length} pinned asset
          {optimisticFavorites.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Favorites Grid */}
      {optimisticFavorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {optimisticFavorites.map((asset) => (
            <Card
              key={asset.symbol}
              className="p-6 bg-surface hover:shadow-lg transition-all duration-300 border border-border group relative cursor-pointer overflow-hidden"
              onClick={() => router.push(`/asset/${asset.symbol}`)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {asset.symbol}
                  </h3>
                  <p className="text-sm text-muted truncate">{asset.name}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(asset.symbol, "remove");
                  }}
                  disabled={isLoading === asset.symbol}
                  className="text-primary hover:text-secondary transition-colors disabled:opacity-50 flex-shrink-0 ml-3 cursor-pointer"
                  aria-label="Unpin asset"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="text-3xl font-bold text-foreground mb-2">
                  $
                  {asset.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-medium ${
                      asset.change24h >= 0 ? "text-positive" : "text-negative"
                    }`}
                  >
                    {asset.change24h >= 0 ? "+" : ""}
                    {asset.change24h.toFixed(2)}%
                  </span>
                  <span className="text-xs text-muted">24h</span>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-2 mb-4 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Market Cap</span>
                  <span className="text-foreground font-medium">
                    ${(asset.marketCap / 1e9).toFixed(2)}B
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Volume 24h</span>
                  <span className="text-foreground font-medium">
                    ${(asset.volume24h / 1e6).toFixed(2)}M
                  </span>
                </div>
              </div>

              {/* AI Signal */}
              {asset.aiSignal && (
                <div
                  className={`p-3 rounded-lg border ${getSignalBg(
                    asset.aiSignal
                  )}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted uppercase tracking-wide">
                      AI Signal
                    </span>
                    <span
                      className={`text-sm font-semibold capitalize ${getSignalColor(
                        asset.aiSignal
                      )}`}
                    >
                      {asset.aiSignal}
                    </span>
                  </div>
                  {asset.aiConfidence && (
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1 bg-background rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            asset.aiSignal === "bullish"
                              ? "bg-positive"
                              : asset.aiSignal === "bearish"
                              ? "bg-negative"
                              : "bg-muted"
                          }`}
                          style={{ width: `${asset.aiConfidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted">
                        {(asset.aiConfidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  )}
                  {asset.aiReasoning && (
                    <p className="text-xs text-muted mt-2 line-clamp-2">
                      {asset.aiReasoning}
                    </p>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center mb-16">
          <div className="mb-4">
            <svg
              className="w-16 h-16 mx-auto text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No pinned assets yet
          </h3>
          <p className="text-muted mb-6">
            Start building your portfolio by pinning assets below
          </p>
        </Card>
      )}

      {/* Suggestions */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Suggested Assets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestions.map((asset) => (
            <Card
              key={asset.symbol}
              className="p-6 bg-surface hover:shadow-lg transition-all duration-300 border border-border cursor-pointer overflow-hidden"
              onClick={() => router.push(`/asset/${asset.symbol}`)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {asset.symbol}
                  </h3>
                  <p className="text-sm text-muted truncate">{asset.name}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(asset.symbol, "add");
                  }}
                  disabled={isLoading === asset.symbol}
                  className="text-muted hover:text-primary transition-colors disabled:opacity-50 flex-shrink-0 ml-3 cursor-pointer"
                  aria-label="Pin asset"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              <div className="mb-2">
                <div className="text-2xl font-bold text-foreground">
                  $
                  {asset.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </div>
                <div
                  className={`text-sm font-medium ${
                    asset.change24h >= 0 ? "text-positive" : "text-negative"
                  }`}
                >
                  {asset.change24h >= 0 ? "+" : ""}
                  {asset.change24h.toFixed(2)}%
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
