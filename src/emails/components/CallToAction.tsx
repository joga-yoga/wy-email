import { Button, Link, Text } from "@react-email/components";

import { BUTTON_STYLE, COLORS, LINK_STYLE } from "@/emails/theme";

interface CallToActionProps {
  href: string;
  children: string;
  /** Set false for internal/ops emails, where the raw-URL fallback is noise. */
  showFallbackLink?: boolean;
}

/**
 * The one CTA shape. Every template uses it, so changing the button means changing
 * `theme.ts` — not eight files that drifted apart.
 *
 * The raw URL below the button is not decoration: corporate mail clients and some
 * webmail readers strip or rewrite button hrefs, and a visible link is the only
 * recovery path a recipient has.
 */
export function CallToAction({ href, children, showFallbackLink = true }: CallToActionProps) {
  return (
    <>
      <Button href={href} style={{ ...BUTTON_STYLE, marginTop: "24px" }}>
        {children}
      </Button>
      {showFallbackLink ? (
        <>
          <Text
            style={{
              margin: "24px 0 0",
              color: COLORS.gray600,
              fontSize: "14px",
              lineHeight: "24px",
            }}
          >
            Jeśli przycisk nie działa, skopiuj ten link:
          </Text>
          <Link href={href} style={LINK_STYLE}>
            {href}
          </Link>
        </>
      ) : null}
    </>
  );
}
