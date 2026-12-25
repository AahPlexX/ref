import { describeIssues, siteSchema, type Site, type SiteInput } from "./schema";

const FALLBACK_ORIGIN = "http://localhost:4173";
const FALLBACK_NAME = "Ref";

function readEnv(value: string | undefined): string | null {
  const trimmed = (value ?? "").trim();
  return trimmed === "" ? null : trimmed;
}

const envOrigin = readEnv(import.meta.env.VITE_SITE_URL);
const envName = readEnv(import.meta.env.VITE_SITE_NAME);

/** True when VITE_SITE_URL was not provided and absolute URLs use the fallback. */
export const siteUsesFallbackOrigin = envOrigin === null;

const siteRecord: SiteInput = {
  name: envName ?? FALLBACK_NAME,
  tagline: "Verified sign-up bonuses and referral offers",
  description:
    "A read-only directory of software, platform and service sign-up bonuses and referral offers. Each listing states the reward, the conditions, the claim steps and the date its terms were last verified.",
  origin: (envOrigin ?? FALLBACK_ORIGIN).replace(/\/+$/, ""),
  language: "en",
  disclosure: {
    heading: "Disclosure",
    body: "Offer links on this site are referral or affiliate links. If you sign up through one, we may receive credits, tokens or a commission from the provider, at no extra cost to you. In many programs the same link or code is what unlocks your own bonus.",
  },
  verificationStandards: [
    "Every listing shows the date its terms and referral link were last confirmed against the provider's published terms.",
    "Verification and modification dates change only when a check or an edit actually takes place.",
    "Every listing separates what you receive from what you must do, and lists the qualification conditions before the outbound link.",
    "Referral codes are always shown in full. No code is hidden behind a click.",
    "No star ratings or review scores are published.",
  ],
  crawlers: [
    "Googlebot",
    "Bingbot",
    "DuckDuckBot",
    "Applebot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
  ],
};

function loadSite(): Site {
  const result = siteSchema.safeParse(siteRecord);
  if (!result.success) {
    throw new Error(`Site configuration failed validation:\n${describeIssues(result.error)}`);
  }
  return result.data;
}

export const site: Site = loadSite();
