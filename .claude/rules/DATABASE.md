# DATABASE RULES — MONGODB

MongoDB is chosen intentionally.

---

## Schema Design
- Schemas are explicit and typed
- No polymorphic chaos
- No mixed responsibilities per document

---

## Indexing
- Every collection must define indexes
- Compound indexes preferred
- TTL indexes for:
  - AI insights
  - Cached market data

---

## Access Layer
- No raw queries in components
- DB access lives in /lib/db only
- No business logic in DB functions

---

## Performance
- Reads > writes
- Cache aggressively
- Avoid fan-out queries
