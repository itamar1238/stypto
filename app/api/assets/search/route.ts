import { NextRequest, NextResponse } from "next/server";
import { searchAssets } from "@/lib/db/models/asset";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";

    const assets = await searchAssets(query);

    return NextResponse.json({
      assets: assets.map((asset) => ({
        id: asset._id.toString(),
        symbol: asset.symbol,
        name: asset.name,
        price: asset.price.usd,
        change24h: asset.percentChange24h,
        marketCap: asset.marketCap,
        volume24h: asset.volume24h,
        rank: asset.rank,
      })),
    });
  } catch (error) {
    console.error("Search assets error:", error);
    return NextResponse.json(
      { error: "Failed to search assets" },
      { status: 500 }
    );
  }
}
