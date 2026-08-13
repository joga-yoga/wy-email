import { Hr, Text } from "@react-email/components";

import { COLORS } from "@/emails/theme";

/**
 * "Instruktor", "Studio", "Lokalizacja" — the session drawer's section headings, which
 * are what turn a long body into something scannable. Same 18px semibold as the app.
 *
 * The rule above it replaces the drawer's `border-t`: a top border on a block element is
 * unreliable in Outlook, an `<hr>` is not.
 */
export function SectionHeading({ children }: { children: string }) {
  return (
    <>
      <Hr style={{ margin: "24px 0 0", borderColor: COLORS.gray200 }} />
      <Text
        style={{
          margin: "16px 0 0",
          color: COLORS.gray800,
          fontSize: "18px",
          fontWeight: 600,
          lineHeight: "24px",
        }}
      >
        {children}
      </Text>
    </>
  );
}
