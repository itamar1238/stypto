"use client";

import { useState, useOptimistic, startTransition } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

interface WatchlistAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  rank: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
}

interface SuggestedAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  aiSignal?: "bullish" | "neutral" | "bearish";
  aiConfidence?: number;
  reasoning?: string;
}

interface UserInfo {
  displayName: string;
  email: string;
  tier: "free" | "pro";
  defaultCurrency: string;
  memberSince: Date;
}

interface ProfileClientProps {
  user: UserInfo;
  watchlist: WatchlistAsset[];
  suggestions: SuggestedAsset[];
  userId: string;
}

export function ProfileClient({
  user,
  watchlist: initialWatchlist,
  suggestions,
  userId,
}: ProfileClientProps) {
  const router = useRouter();
  const [watchlist, setWatchlist] =
    useState<WatchlistAsset[]>(initialWatchlist);
  const [optimisticWatchlist, setOptimisticWatchlist] = useOptimistic(
    watchlist,
    (
      state,
      action: { type: "add" | "remove"; symbol: string; asset?: WatchlistAsset }
    ) => {
      if (action.type === "remove") {
        return state.filter((item) => item.symbol !== action.symbol);
      }
      if (action.type === "add" && action.asset) {
        return [...state, action.asset];
      }
      return state;
    }
  );
  const [removeLoading, setRemoveLoading] = useState<string | null>(null);
  const [addLoading, setAddLoading] = useState<string | null>(null);
  const [addedSuggestions, setAddedSuggestions] = useState<Set<string>>(
    new Set()
  );

  const handleRemoveFromWatchlist = async (symbol: string) => {
    setRemoveLoading(symbol);

    startTransition(() => {
      setOptimisticWatchlist({ type: "remove", symbol });
    });

    try {
      const response = await fetch(`/api/user/favorites?symbol=${symbol}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to remove from watchlist");

      setWatchlist((prev) => prev.filter((item) => item.symbol !== symbol));
      setAddedSuggestions((prev) => {
        const next = new Set(prev);
        next.delete(symbol);
        return next;
      });
    } catch (error) {
      console.error("Error removing from watchlist:", error);
      setWatchlist(initialWatchlist);
    } finally {
      setRemoveLoading(null);
    }
  };

  const handleAddToWatchlist = async (symbol: string) => {
    setAddLoading(symbol);

    // Immediately hide the suggestion
    setAddedSuggestions((prev) => new Set([...prev, symbol]));

    // Find the suggested asset to add optimistically
    const suggestedAsset = suggestions.find((s) => s.symbol === symbol);

    if (!suggestedAsset) {
      setAddedSuggestions((prev) => {
        const next = new Set(prev);
        next.delete(symbol);
        return next;
      });
      setAddLoading(null);
      return;
    }

    // Create a temporary watchlist asset from the suggestion
    const tempAsset: WatchlistAsset = {
      id: suggestedAsset.id,
      symbol: suggestedAsset.symbol,
      name: suggestedAsset.name,
      price: suggestedAsset.price,
      change24h: suggestedAsset.change24h,
      marketCap: 0, // Will be updated on refresh
      volume24h: 0, // Will be updated on refresh
      rank: 0, // Will be updated on refresh
      aiSignal: suggestedAsset.aiSignal,
      aiConfidence: suggestedAsset.aiConfidence,
    };

    startTransition(() => {
      setOptimisticWatchlist({ type: "add", symbol, asset: tempAsset });
    });

    try {
      const response = await fetch("/api/user/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol }),
      });

      if (!response.ok) throw new Error("Failed to add to watchlist");

      // Update the actual state after successful API call
      setWatchlist((prev) => [
        ...prev,
        {
          id: suggestedAsset.id,
          symbol: suggestedAsset.symbol,
          name: suggestedAsset.name,
          price: suggestedAsset.price,
          change24h: suggestedAsset.change24h,
          marketCap: 0,
          volume24h: 0,
          rank: 0,
          aiSignal: suggestedAsset.aiSignal,
          aiConfidence: suggestedAsset.aiConfidence,
        },
      ]);
    } catch (error) {
      console.error("Error adding to watchlist:", error);
      // Revert on error
      setWatchlist(initialWatchlist);
      setAddedSuggestions((prev) => {
        const next = new Set(prev);
        next.delete(symbol);
        return next;
      });
    } finally {
      setAddLoading(null);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: price < 1 ? 4 : 2,
    }).format(price);
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toFixed(0)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Profile Header */}
      <div className="mb-12">
        <Card className="p-8 bg-gradient-to-br from-surface to-background border-2 border-primary/20">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-3xl font-bold text-background">
                    {user.displayName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-1">
                    {user.displayName}
                  </h1>
                  <p className="text-base text-muted">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted">Member since</span>
                  <span className="font-medium text-foreground">
                    {formatDate(user.memberSince)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted">Currency</span>
                  <span className="font-medium text-foreground">
                    {user.defaultCurrency}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <div
                className={`px-4 py-2 rounded-full ${
                  user.tier === "pro"
                    ? "bg-gradient-to-r from-primary to-secondary"
                    : "bg-surface border-2 border-border"
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    user.tier === "pro" ? "text-background" : "text-foreground"
                  }`}
                >
                  {user.tier === "pro" ? "⚡ PRO" : "FREE"}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* My Watchlist */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">
              My Watchlist
            </h2>
            <p className="text-base text-muted">
              {optimisticWatchlist.length} asset
              {optimisticWatchlist.length !== 1 ? "s" : ""} tracked
            </p>
          </div>
          <button
            onClick={() => router.push("/explore")}
            className="px-6 py-3 bg-primary text-background font-semibold rounded-xl hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Add More
          </button>
        </div>

        {optimisticWatchlist.length === 0 ? (
          <Card className="p-12 text-center bg-surface border-2 border-dashed border-border">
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
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Your watchlist is empty
            </h3>
            <p className="text-muted mb-6">
              Start tracking assets to build your personalized portfolio view
            </p>
            <button
              onClick={() => router.push("/explore")}
              className="px-6 py-3 bg-primary text-background font-semibold rounded-xl hover:bg-primary/90 transition-colors inline-block cursor-pointer"
            >
              Explore Assets
            </button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {optimisticWatchlist.map((asset) => (
              <Card
                key={asset.symbol}
                className="p-6 bg-gradient-to-br from-surface to-background hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary/50 cursor-pointer group overflow-hidden"
                onClick={() => router.push(`/asset/${asset.symbol}`)}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="text-muted font-medium text-sm shrink-0">
                      #{asset.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {asset.symbol}
                      </h3>
                      <p className="text-sm text-muted truncate">
                        {asset.name}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromWatchlist(asset.symbol);
                    }}
                    disabled={removeLoading === asset.symbol}
                    className="p-2 rounded-lg hover:bg-background/50 transition-colors shrink-0 cursor-pointer"
                  >
                    <svg
                      className={`w-6 h-6 ${
                        removeLoading === asset.symbol
                          ? "text-muted"
                          : "text-red-400 fill-red-400"
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted mb-1">Price</p>
                    <p className="text-lg font-bold text-foreground">
                      {formatPrice(asset.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">24h Change</p>
                    <p
                      className={`text-lg font-bold ${
                        asset.change24h >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {asset.change24h >= 0 ? "+" : ""}
                      {asset.change24h.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted mb-1">Market Cap</p>
                    <p className="font-medium text-foreground">
                      {formatMarketCap(asset.marketCap)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Volume</p>
                    <p className="font-medium text-foreground">
                      {formatMarketCap(asset.volume24h)}
                    </p>
                  </div>
                </div>

                {asset.aiSignal && asset.aiConfidence && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            asset.aiSignal === "bullish"
                              ? "bg-green-400"
                              : asset.aiSignal === "bearish"
                              ? "bg-red-400"
                              : "bg-yellow-400"
                          }`}
                        />
                        <span className="text-xs font-medium text-muted">
                          AI Signal
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-semibold capitalize ${
                            asset.aiSignal === "bullish"
                              ? "text-green-400"
                              : asset.aiSignal === "bearish"
                              ? "text-red-400"
                              : "text-yellow-400"
                          }`}
                        >
                          {asset.aiSignal}
                        </span>
                        <span className="text-xs text-muted">
                          {Math.round(asset.aiConfidence * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <section>
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-foreground">
                AI Recommendations
              </h2>
            </div>
            <p className="text-base text-muted">
              Assets with bullish signals you might want to track
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestions
              .filter((s) => !addedSuggestions.has(s.symbol))
              .map((asset) => (
                <Card
                  key={asset.symbol}
                  className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 hover:shadow-xl transition-all duration-300 border-2 border-primary/20 hover:border-primary/50 cursor-pointer group"
                  onClick={() => router.push(`/asset/${asset.symbol}`)}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {asset.symbol}
                      </h3>
                      <p className="text-sm text-muted">{asset.name}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToWatchlist(asset.symbol);
                      }}
                      disabled={addLoading === asset.symbol}
                      className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
                    >
                      {addLoading === asset.symbol ? (
                        <svg
                          className="w-5 h-5 text-primary animate-spin"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-5 h-5 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-muted mb-1">Price</p>
                    <p className="text-2xl font-bold text-foreground">
                      {formatPrice(asset.price)}
                    </p>
                    <p
                      className={`text-sm font-medium mt-1 ${
                        asset.change24h >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {asset.change24h >= 0 ? "+" : ""}
                      {asset.change24h.toFixed(2)}% today
                    </p>
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-lg bg-green-400/10 border border-green-400/20">
                    <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-green-400">
                          Bullish
                        </span>
                        <span className="text-xs text-muted">
                          {asset.aiConfidence
                            ? Math.round(asset.aiConfidence * 100)
                            : 0}
                          % confidence
                        </span>
                      </div>
                    </div>
                  </div>

                  {asset.reasoning && (
                    <p className="text-xs text-muted mt-3 line-clamp-2">
                      {asset.reasoning}
                    </p>
                  )}
                </Card>
              ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-surface/50 border border-border">
            <p className="text-xs text-muted text-center">
              AI suggestions are for informational purposes only. Not financial
              advice. Always do your own research.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
