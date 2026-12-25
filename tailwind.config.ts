import containerQueries from "@tailwindcss/container-queries";
import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/** Maps a semantic CSS variable (HSL channels) to a Tailwind colour. */
const token = (name: string): string => `hsl(var(--${name}) / <alpha-value>)`;

const config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        surface: { DEFAULT: token("surface"), muted: token("surface-muted") },
        muted: { foreground: token("muted-foreground") },
        border: { DEFAULT: token("border"), strong: token("border-strong") },
        ring: token("ring"),
        link: token("link"),
        action: {
          DEFAULT: token("action"),
          hover: token("action-hover"),
          foreground: token("action-foreground"),
        },
        verified: { DEFAULT: token("verified"), surface: token("verified-surface") },
        conditional: { DEFAULT: token("conditional"), surface: token("conditional-surface") },
        inactive: { DEFAULT: token("inactive"), surface: token("inactive-surface") },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        "fluid-sm": ["var(--step--1)", { lineHeight: "1.5" }],
        "fluid-base": ["var(--step-0)", { lineHeight: "1.6" }],
        "fluid-lg": ["var(--step-1)", { lineHeight: "1.4" }],
        "fluid-xl": ["var(--step-2)", { lineHeight: "1.25" }],
        "fluid-2xl": ["var(--step-3)", { lineHeight: "1.15" }],
      },
      spacing: {
        "fluid-xs": "var(--space-xs)",
        "fluid-sm": "var(--space-sm)",
        "fluid-md": "var(--space-md)",
        "fluid-lg": "var(--space-lg)",
        "fluid-xl": "var(--space-xl)",
        target: "2.75rem",
      },
      borderRadius: {
        card: "var(--radius)",
        control: "calc(var(--radius) - 0.25rem)",
      },
      maxWidth: {
        measure: "70ch",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "hsl(var(--foreground))",
            "--tw-prose-headings": "hsl(var(--foreground))",
            "--tw-prose-links": "hsl(var(--link))",
            "--tw-prose-bold": "hsl(var(--foreground))",
            "--tw-prose-counters": "hsl(var(--muted-foreground))",
            "--tw-prose-bullets": "hsl(var(--muted-foreground))",
            "--tw-prose-hr": "hsl(var(--border))",
            maxWidth: "70ch",
          },
        },
      },
    },
  },
  plugins: [typography(), containerQueries, animate],
} satisfies Config;

export default config;
