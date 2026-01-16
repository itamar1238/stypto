import "dotenv/config";
import { ObjectId } from "mongodb";
import { getDatabase } from "../lib/db/client";

async function seed() {
  console.log("Starting database seed...");

  const db = await getDatabase();

  // Clear existing data
  await db.collection("assets").deleteMany({});
  await db.collection("users").deleteMany({});
  await db.collection("watchlists").deleteMany({});
  await db.collection("aiInsights").deleteMany({});

  console.log("Cleared existing collections");

  // Seed assets
  const now = new Date();
  const assets = [
    {
      _id: new ObjectId(),
      symbol: "BTC",
      name: "Bitcoin",
      price: { usd: 42350.75, updatedAt: now },
      marketCap: 829000000000,
      volume24h: 28500000000,
      percentChange24h: 2.45,
      logo: null,
      rank: 1,
      lastFetchedAt: now,
    },
    {
      _id: new ObjectId(),
      symbol: "ETH",
      name: "Ethereum",
      price: { usd: 2245.32, updatedAt: now },
      marketCap: 270000000000,
      volume24h: 15200000000,
      percentChange24h: 3.12,
      logo: null,
      rank: 2,
      lastFetchedAt: now,
    },
    {
      _id: new ObjectId(),
      symbol: "SOL",
      name: "Solana",
      price: { usd: 98.45, updatedAt: now },
      marketCap: 42000000000,
      volume24h: 2100000000,
      percentChange24h: -1.23,
      logo: null,
      rank: 5,
      lastFetchedAt: now,
    },
    {
      _id: new ObjectId(),
      symbol: "ADA",
      name: "Cardano",
      price: { usd: 0.52, updatedAt: now },
      marketCap: 18500000000,
      volume24h: 420000000,
      percentChange24h: 0.87,
      logo: null,
      rank: 8,
      lastFetchedAt: now,
    },
    {
      _id: new ObjectId(),
      symbol: "DOGE",
      name: "Dogecoin",
      price: { usd: 0.085, updatedAt: now },
      marketCap: 12200000000,
      volume24h: 680000000,
      percentChange24h: -0.45,
      logo: null,
      rank: 10,
      lastFetchedAt: now,
    },
  ];

  await db.collection("assets").insertMany(assets);
  console.log(`Seeded ${assets.length} assets`);

  // Seed sample user
  const userId = new ObjectId();
  await db.collection("users").insertOne({
    _id: userId,
    email: "demo@example.com",
    passwordHash: "hashed_password_here",
    displayName: "Demo User",
    tier: "free",
    subscriptionExpiresAt: null,
    defaultCurrency: "USD",
    createdAt: now,
    lastLoginAt: now,
  });
  console.log("Seeded demo user");

  // Seed watchlist
  await db.collection("watchlists").insertOne({
    _id: new ObjectId(),
    userId,
    assets: [
      {
        assetId: assets[0]._id,
        symbol: assets[0].symbol,
        name: assets[0].name,
        addedAt: now,
        note: null,
      },
      {
        assetId: assets[1]._id,
        symbol: assets[1].symbol,
        name: assets[1].name,
        addedAt: now,
        note: null,
      },
      {
        assetId: assets[2]._id,
        symbol: assets[2].symbol,
        name: assets[2].name,
        addedAt: now,
        note: null,
      },
    ],
    createdAt: now,
    updatedAt: now,
  });
  console.log("Seeded watchlist");

  // Seed AI insights
  const insights = [
    {
      _id: new ObjectId(),
      assetId: assets[0]._id,
      assetSymbol: assets[0].symbol,
      signal: "bullish" as const,
      confidence: 0.72,
      reasoning:
        "Strong institutional accumulation detected with on-chain metrics showing reduced exchange balances. Network fundamentals remain robust with hash rate at all-time highs.",
      modelVersion: "gpt-4o-mini",
      generatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h ago
      inputData: {
        price: assets[0].price.usd,
        percentChange24h: assets[0].percentChange24h,
        volume24h: assets[0].volume24h,
        marketCap: assets[0].marketCap,
      },
      expiresAt: new Date(Date.now() + 22 * 60 * 60 * 1000), // 22h from now
    },
    {
      _id: new ObjectId(),
      assetId: assets[1]._id,
      assetSymbol: assets[1].symbol,
      signal: "bullish" as const,
      confidence: 0.68,
      reasoning:
        "Ethereum ecosystem activity increasing with DeFi TVL growth. Upcoming network upgrades expected to improve scalability.",
      modelVersion: "gpt-4o-mini",
      generatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4h ago
      inputData: {
        price: assets[1].price.usd,
        percentChange24h: assets[1].percentChange24h,
        volume24h: assets[1].volume24h,
        marketCap: assets[1].marketCap,
      },
      expiresAt: new Date(Date.now() + 20 * 60 * 60 * 1000),
    },
    {
      _id: new ObjectId(),
      assetId: assets[2]._id,
      assetSymbol: assets[2].symbol,
      signal: "neutral" as const,
      confidence: 0.55,
      reasoning:
        "Mixed signals with technical indicators showing consolidation. Trading volume below average suggesting low conviction from market participants.",
      modelVersion: "gpt-4o-mini",
      generatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6h ago
      inputData: {
        price: assets[2].price.usd,
        percentChange24h: assets[2].percentChange24h,
        volume24h: assets[2].volume24h,
        marketCap: assets[2].marketCap,
      },
      expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000),
    },
  ];

  await db.collection("aiInsights").insertMany(insights);
  console.log(`Seeded ${insights.length} AI insights`);

  console.log("\nSeed complete!");
  console.log("\nDemo credentials:");
  console.log("Email: demo@example.com");
  console.log("User ID:", userId.toString());
  console.log("\nAvailable assets:");
  assets.forEach((asset) => {
    console.log(
      `- ${asset.symbol}: http://localhost:3000/asset/${asset.symbol}`
    );
  });

  process.exit(0);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
