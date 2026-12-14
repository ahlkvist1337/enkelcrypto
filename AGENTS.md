# Project architecture

- MarketStrip and CryptoCalculator consume the homepage's existing market query, avoiding additional requests or invented prices.
- ReportReading shares safe formatting, reading-time estimates and verbatim sentence excerpts across daily, weekly and report detail views; never infer new market claims.
- Keep calculator and reading rules in pure src/lib modules with Vitest tests so invalid prices and content changes remain safe.
- GuideRecommendation uses existing public guide routes and lightweight keyword matching, keeping recommendations deterministic without AI calls.
