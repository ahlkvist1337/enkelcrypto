# Project architecture

- MarketStrip and CryptoCalculator consume the homepage's existing market query, avoiding additional requests or invented prices.
- ReportReading shares safe formatting, reading-time estimates and verbatim sentence excerpts across daily, weekly and report detail views; never infer new market claims.
- Keep calculator and reading rules in pure src/lib modules with Vitest tests so invalid prices and content changes remain safe.
- GuideRecommendation uses existing public guide routes and lightweight keyword matching, keeping recommendations deterministic without AI calls.

- Keep tech-theme colours in src/index.css semantic light/dark tokens; preserve the violet/white brand mark independently so theme changes do not alter the logo.
- Header is a newspaper-style top masthead (date line, wordmark, text nav) shared by every page; page width comes from .paper and the Tailwind container (both 1180px) so all pages align.
- Homepage reads like a front page: price line, intro, lead report beside latest news and calculator, then Marknaden (table + chart + movers), Nyheter, newsletter; top-level sections keep .section-head rules, and their content sits in shared .panel surfaces (lighter than the warm paper background) instead of ad-hoc card styles.

- Keep calculator controls compact and use a two-column interior only when the available width supports it; preserve conversion logic and accessible touch targets.

- Use flat lists and tables with hairline rules, IBM Plex Sans with Plex Mono for numbers, and violet only for the logo and dark amber for text links and labels; group content in plain .panel surfaces; avoid card grids, badges, icon boxes, emojis and arrow icons so the site does not look template-generated.

- The masthead and homepage intro share a .tech-band (light card surface with faint grid and amber glow; a dark header was rejected); .panel carries amber corner accents. Keep tech styling in these shared classes, not per component.
- DonationSection and homepage layout share useDonationSettings and pure donation helpers, so visibility stays consistent without duplicate requests; admin saves invalidate that query. Coffee links allow only HTTPS Ko-fi/Buy Me a Coffee hosts.
- Header accepts an optional marketStrip slot supplied by the homepage's existing query; keep it inside the masthead so presentation adds no market requests on other pages.
- Keep masthead navigation always visible beside the wordmark where space permits and wrapped beneath it on smaller screens, never behind a menu button; stack homepage title and description in one reading column for a coherent layout.
- Style navigation states as plain text with a thin text underline, never a filled background, rounded box or inset shadow, to preserve the editorial menu.
