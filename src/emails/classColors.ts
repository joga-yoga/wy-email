/**
 * The class-colour palette, mirroring `wy-frontend/src/lib/classColors.ts` — which in
 * turn mirrors the backend's `CLASS_COLOR_PALETTE` / `ck_class_details_color_palette`.
 * Three copies of one list is not ideal, but the alternative is shipping a shared
 * package between three runtimes for seven strings.
 *
 * Values are **hex**, converted from the frontend's `oklch()` custom properties: no
 * email client parses `oklch`, and inlined email HTML has no cascade to fall back to.
 * Conversion was verified against a known pair — the frontend's `BOOKED_GREEN`
 * constant, `#4F8A62`, round-trips exactly from `oklch(0.5817 0.0877 153.24)`.
 */

export const CLASS_COLORS = [
  "green",
  "teal",
  "blue",
  "lavender",
  "rose",
  "sand",
  "apricot",
] as const;

export type ClassColor = (typeof CLASS_COLORS)[number];

/** `--class-{hue}-600`. The card's colour bar, matching the app's `COLOR_SWATCH_MAP`. */
export const CLASS_COLOR_600: Record<ClassColor, string> = {
  green: "#75B389",
  teal: "#69ACB5",
  blue: "#7592B3",
  lavender: "#9075B3",
  rose: "#B37584",
  sand: "#C0B072",
  apricot: "#B39175",
};

/** `--class-{hue}-700`. The avatar fill, matching the app's `COLOR_FILL_700_MAP`. */
export const CLASS_COLOR_700: Record<ClassColor, string> = {
  green: "#396A49",
  teal: "#39646A",
  blue: "#39506A",
  lavender: "#4E396A",
  rose: "#6A3945",
  sand: "#6A6039",
  apricot: "#6A4F39",
};

/** `--class-{hue}-500`. Tinted panel backgrounds. */
export const CLASS_COLOR_500: Record<ClassColor, string> = {
  green: "#E7F3EB",
  teal: "#E7F2F3",
  blue: "#E7EDF3",
  lavender: "#ECE7F3",
  rose: "#F3E7EA",
  sand: "#F3F1E7",
  apricot: "#F3EDE7",
};

export function isClassColor(value: unknown): value is ClassColor {
  return typeof value === "string" && (CLASS_COLORS as readonly string[]).includes(value);
}

/**
 * Stable hash of a seed to one of the seven hues, for avatar fallbacks.
 *
 * ⚠ Character-for-character the frontend's `hashSeedToClassColor`. If it drifts, the
 * same instructor gets one colour in the app and another in email, which reads as a
 * different person. Seed with an **id, never a name** — a rename must not change the
 * colour.
 */
export function hashSeedToClassColor(seed: string): ClassColor {
  let sum = 0;
  for (let i = 0; i < seed.length; i++) sum += seed.charCodeAt(i);
  return CLASS_COLORS[sum % CLASS_COLORS.length];
}
