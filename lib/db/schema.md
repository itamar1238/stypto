# MongoDB Schema Design

## Why MongoDB?

**Rationale:**

- Read-heavy workload (users browsing assets, viewing insights)
- Denormalized data model prevents joins at runtime
- TTL indexes enable automatic cleanup of ephemeral AI outputs
- Flexible schema evolution as product features expand
- Native support for embedding related data for fast reads

---

## Schema Definitions

### 1. User

**Purpose:** Store user accounts, authentication, and subscription state.

```typescript
interface User {
  _id: ObjectId;
  email: string; // Unique
  passwordHash: string;
  displayName: string;

  // Subscription
  tier: "free" | "pro"; // Monetization constraint
  subscriptionExpiresAt: Date | null;

  // Settings
  defaultCurrency: "USD" | "EUR" | "GBP";

  // Metadata
  createdAt: Date;
  lastLoginAt: Date;
}
```

**Indexes:**

```typescript
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ tier: 1, subscriptionExpiresAt: 1 });
```

**Justification:**

- No relationships to embed
- Email uniqueness enforced at DB level
- Tier + expiration indexed for monetization queries

---

### 2. Asset

**Purpose:** Cache crypto asset metadata and current market data.

```typescript
interface Asset {
  _id: ObjectId;

  // Identity
  symbol: string; // BTC, ETH, etc. (unique)
  name: string; // Bitcoin, Ethereum, etc.

  // Market data (cached from external API)
  price: {
    usd: number;
    updatedAt: Date;
  };
  marketCap: number;
  volume24h: number;
  percentChange24h: number;

  // Metadata
  logo: string | null; // URL
  rank: number; // Market cap rank

  // Cache control
  lastFetchedAt: Date;
}
```

**Indexes:**

```typescript
db.assets.createIndex({ symbol: 1 }, { unique: true });
db.assets.createIndex({ rank: 1 });
db.assets.createIndex({ lastFetchedAt: 1 }); // For cache invalidation
```

**Justification:**

- Denormalized market data embedded in asset document
- No joins required to display asset list
- Symbol as natural key
- lastFetchedAt enables stale data detection

**TTL Strategy:**

- NOT using TTL here; assets are persistent
- Cache invalidation handled by application logic
- Market data refreshes every N minutes via cron

---

### 3. Watchlist

**Purpose:** Store user's watched assets with denormalized data for fast reads.

```typescript
interface Watchlist {
  _id: ObjectId;
  userId: ObjectId; // Owner

  // Denormalized asset data (snapshot at add time)
  assets: Array<{
    assetId: ObjectId;
    symbol: string; // Denormalized for display without lookup
    name: string; // Denormalized
    addedAt: Date;

    // User notes (optional feature)
    note: string | null;
  }>;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**

```typescript
db.watchlists.createIndex({ userId: 1 }, { unique: true }); // One watchlist per user
db.watchlists.createIndex({ "assets.assetId": 1 }); // For checking if asset exists
```

**Justification:**

- **Denormalization decision:** Embed asset symbol/name to avoid joins
- Symbol/name rarely change; acceptable staleness
- One document per user = single query to fetch entire watchlist
- Array size bounded (free tier limit: 10 assets, pro: 50)
- No fan-out queries required

**Alternative rejected:**

- Separate WatchlistItem collection would require N+1 queries or $lookup
- MongoDB $lookup is expensive; violates "no joins at runtime" rule

---

### 4. AIInsight

**Purpose:** Store cached AI-generated analysis with automatic expiration.

```typescript
interface AIInsight {
  _id: ObjectId;

  // Context
  assetId: ObjectId;
  assetSymbol: string; // Denormalized for display

  // AI output (per CORE rules)
  signal: "bullish" | "bearish" | "neutral";
  confidence: number; // 0-1
  reasoning: string; // Human-readable explanation

  // Provenance
  modelVersion: string; // e.g., "gpt-4o-2024-05-13"
  generatedAt: Date;

  // Input context snapshot
  inputData: {
    price: number;
    percentChange24h: number;
    volume24h: number;
    marketCap: number;
  };

  // Cache control
  expiresAt: Date; // TTL index target
}
```

**Indexes:**

```typescript
db.aiInsights.createIndex({ assetId: 1, generatedAt: -1 }); // Latest insight per asset
db.aiInsights.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
db.aiInsights.createIndex({ assetSymbol: 1, generatedAt: -1 }); // Query by symbol
```

**Justification:**

- **TTL usage:** Insights expire after 24 hours (business rule)
- MongoDB automatically deletes expired documents
- No manual cleanup required
- Reduces storage costs for free users
- assetSymbol denormalized to display insights without asset lookup

**TTL Strategy:**

```typescript
// Insights expire 24 hours after generation
expiresAt = generatedAt + 24 hours
```

**Caching logic:**

- Check for valid (non-expired) insight before calling AI
- If found, return cached result
- If not found, generate new insight with new expiresAt

---

## Indexing Strategy Summary

| Collection | Index Type             | Purpose                      |
| ---------- | ---------------------- | ---------------------------- |
| User       | Unique (email)         | Authentication lookup        |
| User       | Compound               | Subscription queries         |
| Asset      | Unique (symbol)        | Asset lookup by ticker       |
| Asset      | Single (rank)          | Sort by market cap           |
| Asset      | Single (lastFetchedAt) | Cache invalidation           |
| Watchlist  | Unique (userId)        | One watchlist per user       |
| Watchlist  | Array (assetId)        | Check asset membership       |
| AIInsight  | Compound               | Latest insight per asset     |
| AIInsight  | TTL                    | Auto-delete expired insights |
| AIInsight  | Compound               | Query by symbol              |

---

## Denormalization Decisions

### ✅ Denormalized

1. **Asset symbol/name in Watchlist**

   - Rationale: Avoids $lookup on every watchlist view
   - Trade-off: Stale data if asset renamed (rare event)
   - Solution: Update symbol/name on watchlist access if changed

2. **Asset symbol in AIInsight**

   - Rationale: Display insights without asset join
   - Trade-off: Duplicate data
   - Solution: Symbol is immutable in practice

3. **Market data in Asset**
   - Rationale: Single query for asset + price
   - Trade-off: Stale data between refreshes
   - Solution: Cache TTL + lastFetchedAt tracking

### ❌ Not Denormalized

1. **User data in Watchlist**

   - Rationale: User data changes infrequently, but needed rarely
   - Solution: Separate query if user info required (not common)

2. **Full asset data in AIInsight**
   - Rationale: Current price at generation time is snapshotted in inputData
   - Solution: Only symbol denormalized for display; link to Asset if needed

---

## Performance Characteristics

**Expected query patterns:**

1. Fetch user watchlist → 1 query (userId lookup)
2. Fetch asset + latest insight → 2 queries (no join needed)
3. List top assets by rank → 1 query (rank index)
4. Check if asset in watchlist → 1 query (array index)

**Write patterns:**

1. Add to watchlist → 1 update (array push)
2. Remove from watchlist → 1 update (array pull)
3. Generate AI insight → 1 insert
4. Update asset prices → Bulk update

**TTL cleanup:**

- MongoDB background task deletes expired AIInsights
- No application logic required
- Runs every 60 seconds

---

## Scaling Considerations

**Free tier constraints:**

- 10 watchlist items max
- 5 AI insights per day
- No historical insight access

**Pro tier:**

- 50 watchlist items max
- Unlimited AI insights
- 30-day insight history

**Implementation:**

- Enforce limits in application layer
- TTL adjusts based on tier (free: 24h, pro: 30d)
- No schema changes required for tier logic

---

## Schema Evolution Plan

**Phase 1 (current):**

- Core schemas as defined above

**Phase 2 (future):**

- Add `AlertRule` collection for price alerts
- Denormalize user tier into Watchlist for per-request limit checks

**Phase 3 (future):**

- Add `Portfolio` collection for holdings tracking
- Denormalize asset prices into Portfolio for P&L calculation

**Migration strategy:**

- MongoDB flexible schema allows field additions without migration
- Use application-level versioning for breaking changes
- No downtime deployments

---

## Anti-Patterns Avoided

❌ **Relational thinking**

- No separate WatchlistItem collection
- No user-asset junction table

❌ **Polymorphic schemas**

- Each collection has single responsibility
- No "type" field with conditional logic

❌ **Unconstrained arrays**

- Watchlist.assets capped at tier limit
- No unbounded growth

❌ **Missing indexes**

- Every query pattern has supporting index
- No full collection scans

❌ **Client-side joins**

- Denormalization prevents $lookup
- Single queries for common reads
