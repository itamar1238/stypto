"use client";

import { Text } from "@/components/ui";
import { SearchBar } from "@/components/explore/search-bar";
import { AssetList } from "@/components/explore/asset-list";

export default function ExplorePage() {
  // Empty initial state - no data, no placeholders
  const assets: Array<{
    symbol: string;
    name: string;
    price: number;
    percentChange24h: number;
    rank: number;
  }> = [];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <Text as="h1" variant="display">
            Explore
          </Text>
        </header>

        <SearchBar onSearch={() => {}} />

        <AssetList assets={assets} />
      </div>
    </div>
  );
}
