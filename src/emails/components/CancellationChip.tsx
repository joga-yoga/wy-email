import { Section, Text } from "@react-email/components";

import { COLORS } from "@/emails/theme";
import { formatDeadlinePl } from "@/emails/utils/formatDatePl";

/**
 * The app's `CancellationChip`: a calm grey box stating how long the booking stays
 * cancellable for free. Bolding the deadline is the point — it is the one thing in this
 * email a reader may need to act on before the class.
 *
 * The app pairs it with a green `ShieldCheck`; there is no icon here for the reason
 * given in `InfoRow` — Gmail strips inline `<svg>`. The reassurance is carried by the
 * copy and the green on the date instead.
 */
export function CancellationChip({ deadline }: { deadline?: string | null }) {
  return (
    <Section
      style={{
        marginTop: "20px",
        borderRadius: "12px",
        backgroundColor: COLORS.gray50,
        padding: "12px 14px",
      }}
    >
      <Text style={{ margin: 0, color: COLORS.gray600, fontSize: "14px", lineHeight: "20px" }}>
        {deadline ? (
          <>
            Bezpłatne odwołanie do{" "}
            <strong style={{ color: COLORS.brandGreen800 }}>{formatDeadlinePl(deadline)}</strong>
          </>
        ) : (
          "Bezpłatne odwołanie w dowolnym momencie"
        )}
      </Text>
    </Section>
  );
}
