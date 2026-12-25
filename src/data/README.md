# Data layer

All domain content lives in this directory. Nothing outside it names a program,
an amount, a code, a category or a URL.

| File | Holds |
| --- | --- |
| `schema.ts` | zod contracts for categories, offers, site settings and the whole dataset |
| `offers.ts` | offer records (intentionally empty until the owner supplies verified records) |
| `categories.ts` | category taxonomy for hubs and filter facets |
| `site.ts` | site identity, disclosure text, verification standards, crawler list |
| `catalog.ts` | loader: validates everything once and exposes read-only selectors |

## Adding an offer

Append one object to `offerRecords` in `offers.ts`. Every key below is required.
Use `null` where a value does not apply; do not omit keys and do not add extra
keys (records are parsed in strict mode). An invalid record stops `pnpm dev` and
`pnpm build` with a list of the failing fields.

| Field | Type and limits | Meaning |
| --- | --- | --- |
| `slug` | lowercase kebab-case, unique | URL segment of the offer page |
| `title` | text, max 90, unique | Offer headline; also the page title and link text |
| `status` | `active`, `conditional`, `paused` or `expired` | Current state of the offer |
| `categorySlug` | slug of an existing category | Hub the offer is listed under |
| `summary` | text, max 320 | Factual one-paragraph summary: bonus, eligibility, claim method |
| `entity.name` | text, max 60 | Provider or product name |
| `entity.url` | https URL | Provider home page (not the referral link) |
| `entity.kind` | `software` or `service` | Selects SoftwareApplication or Product markup |
| `entity.applicationCategory` | text, max 60, or `null` | schema.org application category, shown on the page |
| `entity.operatingSystem` | text, max 80, or `null` | Supported platforms, shown on the page |
| `reward.display` | text, max 24 | The reward as printed, with its unit or currency symbol |
| `reward.label` | text, max 60 | What the reward is (kind of credit, cash, waiver) |
| `reward.comparableValue` | non-negative number or `null` | Value in one common currency, used only for sorting |
| `reward.valueInPractice` | text, max 400, or `null` | What the reward translates to in real usage |
| `valueProposition.youReceive.headline` | text, max 120 | What the user gets |
| `valueProposition.youReceive.detail` | text, max 400 | Conditions and form of the reward |
| `valueProposition.youReceive.timing` | `instant` or `after-qualification` | When the reward arrives |
| `valueProposition.youMustDo.headline` | text, max 120 | What the user must do |
| `valueProposition.youMustDo.detail` | text, max 400 | Thresholds, deadlines and exclusions |
| `valueProposition.referrerReceives` | text, max 200, or `null` | What this site receives for the referral |
| `qualifications[]` | 1 to 8 items | Checklist shown before the outbound link |
| `qualifications[].kind` | `new-account`, `region`, `minimum-deposit`, `minimum-spend`, `identity-verification`, `expiration-window`, `payment-method` or `other` | Selects the icon |
| `qualifications[].label` | text, max 60 | Short requirement |
| `qualifications[].detail` | text, max 240, or `null` | Longer explanation, always visible on the offer page |
| `claim.url` | https URL | Referral or affiliate destination |
| `claim.code` | text, max 64, or `null` | Referral code, shown in full |
| `claim.codePlacement` | text, max 240, or `null` | Where the code is entered; required when `claim.code` is set |
| `redemptionSteps[]` | 2 to 12 items of `title` (max 100) and `detail` (max 500) | Chronological claim walkthrough |
| `terms.payoutTimeline` | text, max 240 | When the reward posts |
| `terms.regions` | text, max 240 | Where the offer is available |
| `terms.stackability` | text, max 240, or `null` | Whether it combines with other promotions |
| `terms.expiresAt` | ISO 8601 timestamp with offset, or `null` | Published end of the offer |
| `terms.sourceUrl` | https URL or `null` | Provider page where the terms were checked |
| `troubleshooting[]` | 0 to 8 items of `problem` (max 160) and `fix` (max 400) | Known redemption problems |
| `faqs[]` | 0 to 10 items of `question` (max 160) and `answer` (max 600) | Visible FAQ; also emitted as FAQPage markup |
| `verifiedAt` | ISO 8601 timestamp with offset | When terms and link were last confirmed |
| `publishedAt` | ISO 8601 timestamp with offset | When the listing first went live |
| `modifiedAt` | ISO 8601 timestamp with offset, not before `publishedAt` | When the listing content last changed |

Change `verifiedAt` only when a check was actually performed and `modifiedAt`
only when the record actually changed. Both are printed on the page and
emitted in JSON-LD and `sitemap.xml`.

## Adding a category

Append to `categoryRecords` in `categories.ts`: `slug` (kebab-case, unique),
`name` (max 60, unique), `description` (max 200, used as the meta description
and hub lede) and `intro` (max 600, hub introduction). A category with no
offers still gets a hub page, marked `noindex` and left out of `sitemap.xml`
until its first offer is added.
