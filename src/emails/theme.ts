/**
 * Shared visual tokens for every template.
 *
 * Values are **hex, not oklch**. The frontend defines these as
 * `oklch(...)` custom properties in `src/styles/globals.css`, which no email client
 * understands — and there is no cascade here to fall back to, since email HTML is
 * inlined and self-contained. The hex values below are the sampled equivalents; the
 * frontend's own comment records `--brand-green-700` as `#4F8A63`.
 *
 * Keep this file as the only place a colour is chosen. A template that hardcodes one is
 * a template that will be missed the next time the brand shifts.
 */

export const COLORS = {
  /** brand-green-700 — every call to action. */
  brandGreen700: "#4F8A63",
  /** Slightly darker, for text on white where the button green is too light to read. */
  brandGreen800: "#3F7050",

  gray50: "#f8f8f9",
  gray100: "#f1f1f3",
  gray200: "#e6e6ea",
  gray400: "#a3a3ac",
  gray500: "#868690",
  gray600: "#64646f",
  gray700: "#50505a",
  gray800: "#2f3138",
  white: "#ffffff",

  /** Cancellations only. Never a CTA. */
  red50: "#fef2f2",
  red200: "#fecaca",
  red600: "#dc2626",

  /** "Something changed" — the drawer's amber notice tone. */
  amber50: "#fffbeb",
  amber700: "#b45309",

  greenTint: "#eef5f0",
} as const;

/**
 * Pill-shaped CTA. `border-radius: 9999px` is honoured by every modern client and
 * degrades to a square button in Outlook's Word renderer, which is acceptable — the
 * button still reads as a button.
 */
export const BUTTON_STYLE = {
  backgroundColor: COLORS.brandGreen700,
  borderRadius: "9999px",
  color: COLORS.white,
  display: "inline-block",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "20px",
  padding: "12px 28px",
  textDecoration: "none",
} as const;

/**
 * Secondary action — the app's `variant="muted"`. Used where a second button would
 * otherwise compete with the primary CTA, e.g. "Nawiguj w Google Maps" sitting above
 * "Zobacz rezerwację".
 */
export const BUTTON_MUTED_STYLE = {
  backgroundColor: COLORS.gray100,
  borderRadius: "9999px",
  color: COLORS.gray700,
  display: "inline-block",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "20px",
  padding: "12px 24px",
  textDecoration: "none",
} as const;

/** The "if the button does not work, here is the raw URL" link under every CTA. */
export const LINK_STYLE = {
  color: COLORS.brandGreen800,
  fontSize: "14px",
  textDecoration: "underline",
  wordBreak: "break-all",
} as const;
