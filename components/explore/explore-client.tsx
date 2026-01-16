"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

interface Asset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  rank: number;
  isFavorite: boolean;
}

interface ExploreClientProps {
  initialAssets: Asset[];
  initialQuery: string;
}

export function ExploreClient({
  initialAssets,
  initialQuery,
}: ExploreClientProps) {
  const router = useRouter();
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [query, setQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState<string | null>(null);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query !== initialQuery) {
        setIsSearching(true);
        try {
          const response = await fetch(
            `/api/assets/search?q=${encodeURIComponent(query)}`
          );
          const data = await response.json();

          // Get current favorites
          const favResponse = await fetch("/api/user/favorites");
          const favData = await favResponse.json();
          const favoriteSymbols = favData.favorites || [];

          // Merge with favorite status
          const assetsWithFavorites = data.assets.map((asset: any) => ({
            ...asset,
            isFavorite: favoriteSymbols.includes(asset.symbol),
          }));

          setAssets(assetsWithFavorites);

          // Update URL
          const params = new URLSearchParams();
          if (query) params.set("q", query);
          router.replace(`/explore?${params.toString()}`);
        } catch (error) {
          console.error("Search error:", error);
        } finally {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, initialQuery, router]);

  const toggleFavorite = async (symbol: string, currentlyFavorite: boolean) => {
    setFavoriteLoading(symbol);

    try {
      if (currentlyFavorite) {
        const response = await fetch(`/api/user/favorites?symbol=${symbol}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("Failed to remove favorite");

        setAssets((prev) =>
          prev.map((a) =>
            a.symbol === symbol ? { ...a, isFavorite: false } : a
          )
        );
      } else {
        const response = await fetch("/api/user/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symbol }),
        });

        if (!response.ok) throw new Error("Failed to add favorite");

        setAssets((prev) =>
          prev.map((a) =>
            a.symbol === symbol ? { ...a, isFavorite: true } : a
          )
        );
      }
    } catch (error) {
      console.error("Toggle favorite error:", error);
    } finally {
      setFavoriteLoading(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-3">
          Explore Assets
        </h1>
        <p className="text-muted">
          Discover stocks and crypto. {assets.length} results
        </p>
      </div>
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or symbol..."
            className="w-full px-6 py-4 bg-surface border-2 border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
          />
          <svg
            className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
      Search
      {/* Loading State */}
      {isSearching ? (
        <div className="grid grid-cols-1 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card
              key={i}
              className="p-6 bg-surface border border-border animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="h-6 bg-border rounded w-20 mb-2"></div>
                  <div className="h-4 bg-border rounded w-32"></div>
                </div>
                <div className="h-8 bg-border rounded w-24"></div>
              </div>
            </Card>
          ))}
        </div>
      ) : assets.length === 0 ? (
        <Card className="p-12 text-center bg-surface border border-border">
          <svg
            className="w-16 h-16 mx-auto text-muted mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No assets found
          </h3>
          <p className="text-muted">Try a different search term</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {assets.map((asset) => (
            <Card
              key={asset.symbol}
              className="p-6 bg-surface hover:shadow-lg transition-all duration-300 border border-border cursor-pointer group overflow-hidden"
              onClick={() => router.push(`/asset/${asset.symbol}`)}
            >
              <div className="flex items-center justify-between gap-6">
                {/* Left: Rank & Info */}
                <div className="flex items-center gap-6 flex-1 min-w-0">
                  <div className="text-muted font-medium w-8 text-center shrink-0">
                    {asset.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {asset.symbol}
                    </h3>
                    <p className="text-sm text-muted truncate">{asset.name}</p>
                  </div>
                </div>

                {/* Middle: Stats */}
                <div className="hidden md:flex items-center gap-8">
                  <div>
                    <p className="text-xs text-muted mb-1">Price</p>
                    <p className="text-base font-semibold text-foreground">
                      $
                      {asset.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">24h Change</p>
                    <p
                      className={`text-base font-semibold ${
                        asset.change24h >= 0 ? "text-positive" : "text-negative"
                      }`}
                    >
                      {asset.change24h >= 0 ? "+" : ""}
                      {asset.change24h.toFixed(2)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Market Cap</p>
                    <p className="text-base font-semibold text-foreground">
                      ${(asset.marketCap / 1e9).toFixed(2)}B
                    </p>
                  </div>
                </div>

                {/* Right: Favorite Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(asset.symbol, asset.isFavorite);
                  }}
                  disabled={favoriteLoading === asset.symbol}
                  className={`shrink-0 transition-colors disabled:opacity-50 cursor-pointer ${
                    asset.isFavorite
                      ? "text-primary hover:text-secondary"
                      : "text-muted hover:text-primary"
                  }`}
                  aria-label={
                    asset.isFavorite
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  <svg
                    className="w-7 h-7"
                    fill={asset.isFavorite ? "currentColor" : "none"}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              {/* Mobile Stats */}
              <div className="md:hidden mt-4 pt-4 border-t border-border grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted mb-1">Price</p>
                  <p className="text-sm font-semibold text-foreground">
                    $
                    {asset.price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted mb-1">24h</p>
                  <p
                    className={`text-sm font-semibold ${
                      asset.change24h >= 0 ? "text-positive" : "text-negative"
                    }`}
                  >
                    {asset.change24h >= 0 ? "+" : ""}
                    {asset.change24h.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted mb-1">Market Cap</p>
                  <p className="text-sm font-semibold text-foreground">
                    ${(asset.marketCap / 1e9).toFixed(2)}B
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
