# Project architecture

- MarketStrip and CryptoCalculator consume the homepage's existing market query, avoiding additional requests or invented prices.
- ReportReading shares safe formatting, reading-time estimates and verbatim sentence excerpts across daily, weekly and report detail views; never infer new market claims.
- Keep calculator and reading rules in pure src/lib modules with Vitest tests so invalid prices and content changes remain safe.
- GuideRecommendation uses existing public guide routes and lightweight keyword matching, keeping recommendations deterministic without AI calls.

- Keep tech-theme colours in src/index.css semantic light/dark tokens; preserve the violet/white brand mark independently so theme changes do not alter the logo.
- Use the shared portal navigation as a fixed desktop rail and a compact mobile header; keep page offsets in src/index.css so every existing page shares the shell.
- Arrange the homepage as report/news, unified market metrics, then chart/calculator sections; retain all content while making reading and market tasks distinct.

- Keep calculator controls compact and use a two-column interior only when the available width supports it; preserve conversion logic and accessible touch targets.

- Use flat neutral report surfaces, rule-separated summaries and inline guide links; avoid decorative icon boxes and tinted navigation pills to keep reading distinct from app controls.
