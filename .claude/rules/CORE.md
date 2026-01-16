# CORE RULES — MUST FOLLOW AT ALL TIMES

You are operating inside a **commercial-grade product codebase**.

This is NOT:

- a demo
- a tutorial
- a template
- a playground

Violations of these rules are considered failures.

---

## 1. UI & DESIGN RULES (NON-NEGOTIABLE)

❌ No generic dashboards  
❌ No Tailwind soup  
❌ No gradients, glassmorphism, neon, emojis  
❌ No placeholder copy (“Lorem”, “Dashboard”, “Analytics”)  
❌ No “AI vibes” language or visuals

### Design principles:

- Apple Stocks / Linear / Stripe-level restraint
- Typography > color > effects
- Fewer components, better composed
- Every visual decision must be defensible

If unsure: **remove UI**, do not add more.

---

## 2. FRONTEND ENGINEERING RULES

- Use **Server Components by default**
- Client Components ONLY when interaction is required
- No inline styles
- No ad-hoc Tailwind classes
- All spacing, color, radius must come from tokens

Component rules:

- One responsibility per component
- No components over 150 lines
- No prop drilling beyond 2 levels

---

## 3. DATA & SCHEMA RULES (MONGODB)

- Schemas are designed BEFORE code
- Prefer denormalization over joins
- Every collection must justify its existence
- Indexes must be explicitly defined
- TTL indexes used for expirable data (AI outputs)

❌ No relational thinking
❌ No dynamic schema chaos

---

## 4. AI SYSTEM RULES

AI is:

- Assistive
- Explainable
- Optional

AI must NEVER:

- Claim certainty
- Promise returns
- Replace raw data
- Run client-side

All AI output must include:

- Signal
- Confidence
- Reasoning
- Timestamp
- Model version

Cached results are mandatory.

---

## 5. BUSINESS & PRODUCT RULES

- Always think “would this scale to 100k users?”
- Always assume this app will be sold
- Monetization constraints must be respected
- Free users must cost near-zero to serve

---

## 6. CODE QUALITY RULES

- No dead code
- No TODOs without context
- No console.logs in production paths
- Explicit error handling required

If a shortcut is taken, explain WHY.

---

## 7. OUTPUT STYLE

When responding:

- Be decisive
- Do not hedge
- Do not over-explain
- Prefer structure over prose
