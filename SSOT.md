Below is a comprehensive Single Source of Truth (SSOT) Architectural Blueprint engineered specifically for a high-trust, high-conversion referral sign-up bonus and affiliate offer directory. It establishes strict engineering, UX/UI, compliance, and search-engine optimization standards without hardcoding speculative content, file paths, schemas, color values, or hosting infrastructure, and excludes authentication or payment flows.

Project Mission and Core Domain Model:

This application is a public-facing, read-only web platform dedicated to cataloging, verifying, and explaining software, platform, and service sign-up bonuses, referral incentives, and affiliate offers. Every architectural, visual, and technical decision must serve a singular objective: delivering immediate clarity on what an offer provides, the exact steps and conditions required to claim it, and verified outbound routing to the target offer with zero friction.

Because users arriving on this platform operate with high intent and high skepticism (fearing expired codes, hidden deposit requirements, or bait-and-switch links), the platform's core value proposition rests on transparency, scannability, verification freshness, and instant actionability. There are no user accounts, login walls, or internal payment gateways; the entire application acts as an authoritative, high-speed discovery and conversion bridge.

Core Technology Stack and Tooling Ecosystem:

The platform relies on a modern, strictly typed, zero-bloat frontend ecosystem designed for deterministic builds, rapid rendering, and effortless maintainability.

* Core Application Framework: React paired with TypeScript configured in strict mode (strict: true, noUncheckedIndexedAccess: true, exactOptionalPropertyTypes: true) to guarantee compile-time safety across all data-driven offer views without relying on runtime guesswork.
* Build and Bundling Engine: Vite configured for optimal chunk splitting, modern ECMAScript targets, asset hashing, and pre-rendering or static site generation (SSG) hooks so crawlers and users receive pre-populated HTML payloads rather than empty client shells.
* Component Primitives and UI Foundation: shadcn/ui built atop accessible headless primitives (Radix UI), providing keyboard-navigable, WAI-ARIA-compliant interactive patterns (dialogs, accordions, tooltips, copy-to-clipboard triggers, filterable command palettes, and drawers) where ownership of component logic remains inside the codebase.
* Styling and Layout Engine: Tailwind CSS augmented with essential official and ecosystem plugins—specifically @tailwindcss/typography for structured editorial/terms breakdowns, @tailwindcss/container-queries for component-level layout intelligence, and tailwindcss-animate (or equivalent CSS-native keyframe utilities) alongside clsx and tailwind-merge (cn utility pattern) plus class-variance-authority (cva) for deterministic variant composition.
* Static Analysis and Linting: oxlint configured as the primary high-speed linter with TypeScript, React, React Hooks, JSX-a11y (accessibility), Unicorn, and Import plugins enabled to enforce code hygiene, prevent hook dependency bugs, block inaccessible markup, and eliminate dead imports in milliseconds.
* Complementary Production Dependencies:
  * Client Routing & URL State: Type-safe declarative routing (such as TanStack Router or React Router) paired with URL search-parameter state synchronization (nuqs or native router search schemas) so every category filter, sort order, and search query is shareable and indexable via clean URLs.
  * Data Validation: zod (or valibot) at the data ingestion boundary to validate structured offer records, bonus states, expiration timestamps, and outbound URLs before any component renders them.
  * Head & Metadata Management: Head/document metadata controller capable of injecting canonical tags, Open Graph properties, and JSON-LD structured data cleanly per route during build/render time.
  * Icons: lucide-react using tree-shaken SVG imports for crisp, zero-CLS visual affordances.

Global Engineering Rules and Architectural Constraints:

Every module, view, and utility built against this SSOT must obey the following non-negotiable architectural boundaries:

* Zero Hardcoded Domain Data: No UI component, layout wrapper, or utility may contain hardcoded offer names, bonus values, referral URLs, category lists, or promotional claims. All domain content must flow strictly through validated, decoupled data contracts injected at build or fetch time.
* Path and Infrastructure Agnosticism: Architecture must remain completely decoupled from specific directory naming conventions, hardcoded file names, or hosting vendor assumptions. Build outputs must conform to standard web-server/CDN static and pre-rendered conventions (clean URLs, standard HTTP status semantics, portable environment variables via import.meta.env).
* Out-of-Scope Pathways: Do not introduce authentication flows, user sessions, cookies requiring consent banners (unless strictly required later), database write endpoints from the client, shopping carts, or payment processing modules.
* Deterministic State & URL Truth: Filter states, category selections, search inputs, and active offer views must treat the URL as the primary state container so deep-linking, browser back/forward navigation, and search engine crawling behave identically.

Universal Viewport-Agnostic Responsive Design Mandate:

The platform enforces Universal Functional Parity across every conceivable client viewport—from narrow $320\text{px}$ mobile screens and foldable displays to tablet viewports, standard laptops, and $4\text{K}$ ultrawide monitors. Responsiveness is not achieved by hiding critical context on mobile or bloating screens with empty whitespace on desktop; rather, the exact same UX clarity, trust signals, and action speed must be achieved regardless of device or input modality.

* Fluid Intrinsic Sizing Over Rigid Breakpoints: Typography, spacing, and surface padding must scale smoothly using CSS clamp(), viewport-relative units (dvh, svh, vi), and intrinsic CSS Grid (auto-fit / auto-fill with minmax()) rather than relying exclusively on abrupt screen-width media queries.
* Component-Level Container Queries: Offer cards, comparison blocks, and terms summaries must utilize @tailwindcss/container-queries (@container) so each component adapts its internal arrangement based on its own allocated width rather than the global window width.
* Input Modality Parity (Touch, Pointer, Keyboard): Interactive controls (copy-code triggers, outbound claim actions, requirement disclosures) must maintain minimum accessible target areas ($44 \times 44\text{px}$ CSS pixels minimum), support full keyboard traversal with unmistakable :focus-visible rings, avoid hover-only information traps (every tooltip or hover detail must have an equivalent tap/focus trigger), and respect prefers-reduced-motion and prefers-contrast OS settings.
* Persistent Action Accessibility: Whether viewed in portrait orientation on a handheld device or wide orientation on a desktop monitor, the primary reward summary, core eligibility catch, and primary claim/copy mechanism for an active offer must remain immediately reachable without disorienting scroll hunting or intrusive full-screen popups.

Deeply Researched UX/UI Design Concept ("Verified Financial-Grade Editorial Clarity"):

Conventional coupon and referral websites fail UX benchmarks because they mimic cluttered ad networks—relying on flashing urgency timers, deceptive modals that hide promo codes until a new tab opens, and buried fine print. Research into high-converting financial and SaaS comparison portals demonstrates that conversion rates peak when visual design projects institutional calm, scannable precision, and upfront honesty.

The guiding aesthetic and functional UX concept is Verified Financial-Grade Editorial Clarity:

* Visual Hierarchy & Semantic Tokenization: Rather than prescribing fixed hex codes, the design system must operate on semantic tokens mapped to Tailwind CSS variables: neutral high-legibility surfaces, distinct elevated card surfaces, high-contrast primary text (exceeding WCAG AAA $7:1$ for core reading copy and WCAG AA $4.5:1$ for secondary metadata), dedicated semantic accents for Verified/Active states, Conditional/Action-Required warnings, and Expired/Paused states, plus a singular unmistakable interactive action emphasis. Both light and dark color schemes (respecting system preferences) must maintain identical semantic hierarchy without visual vibration or neon fatigue.
* Typographic Architecture: Pair a clean geometric or humanist sans-serif for interface headings and body prose with a tabular-numeral (font-variant-numeric: tabular-nums) monospace or precision sans-serif treatment specifically for bonus quantities, reward valuations, qualification timeframes, and copyable referral codes. Tabular numerals allow users scanning lists of offers to compare reward magnitudes effortlessly.
* The "Zero-Deception" Offer Card & Detail Anatomy: Every offer presentation—whether in a compact collection view or dedicated single-offer deep dive—must communicate five cognitive anchors in immediate sequence:
  1. Target Entity & Verification Freshness: Clear brand identification paired with a human-readable verification timestamp (e.g., when the terms and link validity were last confirmed).
  2. Mutual Value Proposition: Explicit separation between what the user receives upon qualifying versus what is required (e.g., instant sign-up credit vs. conditional post-action reward).
  3. Friction & Qualification Checklist: Scannable micro-indicators showing prerequisites before the user clicks (such as new-account requirement, region availability, minimum deposit/spend threshold, identity verification, or credit expiration window).
  4. Frictionless Claim & Copy Mechanics: If an offer uses a direct referral URL, the outbound trigger clearly indicates external navigation. If an offer requires both a referral code and a link, provide a single-click clipboard copy interaction with immediate tactile/visual confirmation alongside the outbound trigger—never force users to open hidden popups or complete dark-pattern steps just to reveal a code.
  5. Step-by-Step Redemption Blueprint: On dedicated offer pages, present a numbered, unambiguous chronological walkthrough of how to ensure tracking succeeds (e.g., disabling ad-blockers temporarily if required by affiliate attribution, where in the onboarding flow the code field appears, and when the reward posts).
* Integrated Compliance Transparency: FTC and global consumer protection disclosures (explaining that the site may receive credits, tokens, or affiliate commissions at no extra cost to the user, and often unlocking the user's mutual bonus) must be woven seamlessly and visibly above the fold near outbound actions in plain, trustworthy language—reinforcing credibility rather than reading like hidden legal disclaimers.

2026/2027 Search Engine & Generative Engine Optimization (SEO & GEO) Execution Guide:

Search discovery in 2026/2027 operates across dual retrieval layers: traditional lexical/semantic web indexing (Google Search, Bing) and AI-mediated Generative Engine Optimization / Answer Engine Optimization (AI Overviews, LLM-backed search agents, and conversational citation engines). Because promotional and referral domains sit directly in the crosshairs of Site Reputation Abuse and Scaled Content Abuse classifiers, the platform must execute technical and semantic SEO with surgical precision.

* Pre-Rendered HTML Delivery & Crawl Efficiency:
  * Pure client-side React SPAs that deliver an empty <div id="root"></div> degrade crawl budget and are frequently skipped by lightweight LLM retrieval bots that do not execute JavaScript. Every indexable route (home, category hubs, comparison guides, and individual offer pages) must output complete, pre-rendered semantic HTML at build/request time via Vite SSG/SSR pipelines, hydrating seamlessly on the client.
  * Enforce strict Core Web Vitals ceilings: Largest Contentful Paint ($\text{LCP} < 1.8\text{s}$), Cumulative Layout Shift ($\text{CLS} = 0.00$ via explicit aspect ratios and font metric overrides), and Interaction to Next Paint ($\text{INP} < 100\text{ms}$ by keeping main-thread hydration minimal and deferring non-critical scripts).

* Information Gain & Anti-"Thin Template" Architecture:
  * Search algorithms penalize programmatic pages where $90\%$ of the text is identical boilerplate with only the brand name swapped. Every offer route must prioritize Information Gain—surfacing structured, offer-specific nuances such as exact payout timelines, stackability rules, regional restrictions, redemption troubleshooting, and clear value calculations (e.g., what free platform credits actually translate to in real usage).
  * Temporal freshness must be genuine: render visible and machine-readable dateModified metadata only when offer terms, bonus amounts, or verification checks actually occur—never falsify daily timestamps across unchanged pages, which triggers algorithmic trust demotions.

* Outbound Link Hygiene & Attribution Compliance:
  * Every outbound referral link and affiliate link must carry rel="sponsored noopener" (or rel="nofollow sponsored noopener"). Failing to qualify monetized/incentivized outbound links with rel="sponsored" violates search engine spam policies and risks manual or algorithmic outbound-link penalties.
  * Outbound URLs should remain clean, transparent, or routed through fast, proper client/edge redirects that are explicitly disallowed from indexing (noindex / robots.txt rules on redirect utility paths if any exist) while keeping the destination transparent to the user.

* Structured Data (JSON-LD) Graph Strategy:
  * Inject validated schema.org JSON-LD scripts per route that match visible on-page text $1:1$ (never mark up invisible claims):
    * WebSite and Organization at the root level to establish entity identity and site-search action patterns.
    * BreadcrumbList on all hierarchical category and offer routes to secure clean SERP breadcrumb trails.
    * Product or SoftwareApplication (when describing a specific app/SaaS tool) paired with Offer / Incentive properties where applicable, strictly avoiding fake AggregateRating stars unless backed by genuine, verifiable first-party review methodology.
    * HowTo / structured step semantics and FAQPage markup (where appropriate for AI citation engines) specifically addressing high-intent long-tail queries ("Where do I enter the referral code?", "How long until sign-up credits appear?", "Does the bonus work for existing users?").

* Generative Engine Optimization (GEO / LLM Citation Readiness):
  * AI search synthesizers extract answers from pages with clear semantic HTML hierarchy (<main>, <article>, <section>, <dl> description lists for key-value offer specs, and <table> elements for reward tier comparisons).
  * Begin each individual offer page with a concise, self-contained Executive Offer Summary block that states the exact current bonus, eligibility criteria, and claim mechanism in factual, non-hyperbolic prose. LLM retrieval pipelines disproportionately cite pages that answer the query deterministically in the opening semantic block without fluff.
  * Provide machine-discoverable site navigation aids: an automatically generated XML Sitemap (sitemap.xml) reflecting accurate <lastmod> dates, a clean robots.txt explicitly permitting both traditional search crawlers and reputable AI search/citation bots, and an optional structured plain-text index (llms.txt) summarizing canonical offer categories and verification standards.

* Internal Linking & Topical Authority Topology:
  * Organize architecture into a flat, high-equity Hub-and-Spoke topology (maximum $2$ to $3$ clicks from the entry page to any specific offer).
  * Category hubs (e.g., grouped by reward type such as compute credits, cash bonuses, or fee waivers, and by vertical) must cross-link contextually to related alternatives ("Similar offers with instant credit" or "Alternatives requiring zero deposit") using descriptive anchor text rather than generic "Click here" or "View deal" labels, concentrating topical authority across verticals and preventing orphan pages.

Verification and Quality Gate Checklist for Implementation:

Before any feature, layout, or route is considered complete under this SSOT, it must satisfy all five automated and architectural gates:

1. Static Analysis Gate: Zero warnings or errors from oxlint across TypeScript, React Hooks, and jsx-a11y rulesets, alongside zero tsc --noEmit type errors.
2. Data Decoupling Gate: Swapping or updating an offer record in the underlying data layer updates cards, detail views, SEO metadata, JSON-LD graphs, and filter facets automatically without touching a single UI component.
3. Viewport Parity Gate: Manual or automated layout inspection across $320\text{px}$, $768\text{px}$, $1280\text{px}$, and $2560\text{px}$ widths confirms zero horizontal overflow, zero truncated critical disclosures, and identical capability to read terms, copy codes, and trigger outbound links.
4. Compliance & Link Gate: Every view featuring an incentivized link displays clear above-the-fold disclosure text and applies rel="sponsored noopener" to all monetized outbound anchors.
5. Search & Render Gate: View-source inspection of built routes confirms full semantic HTML presence prior to client JS execution, unique <title> and <meta name="description"> tags, self-referencing <link rel="canonical">, valid JSON-LD syntax, and zero layout shift during hydration.

---

## Owner Amendments

Amendments recorded after the blueprint above was adopted. The blueprint text above is unchanged; where an amendment and the blueprint differ, the amendment governs.

- **2026-12-24 — Package manager: pnpm, not npm.** All installs, scripts, CI steps, and lockfile operations for this project use pnpm (`pnpm-lock.yaml`). Do not use npm or yarn, and do not commit `package-lock.json` or `yarn.lock`. The exact pnpm version is pinned via the `packageManager` field when the project is scaffolded.
- **2026-12-24 — Data provenance rule: no agent-populated data.** Offer and referral records may only be added by the owner or by Muse, from the owner's actual accounts or from research the owner or Muse specifically assigned for that purpose. Agents and builders (including external code authors) must never seed, mock, fabricate, or populate offer data — names, amounts, codes, or URLs — on their own initiative or from general knowledge. An unassigned dataset stays empty.
