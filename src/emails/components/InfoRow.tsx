import type { ReactNode } from "react";

import { COLORS } from "@/emails/theme";

export type InfoTone = "neutral" | "amber" | "green";

const VALUE_COLOR: Record<InfoTone, string> = {
  neutral: COLORS.gray800,
  amber: COLORS.amber700,
  green: COLORS.brandGreen800,
};

interface InfoRowProps {
  label: string;
  value: ReactNode;
  /** Secondary detail, shown after a middot — "75 min", "zostały ostatnie miejsca". */
  hint?: string | null;
  tone?: InfoTone;
}

/**
 * Label-over-value row, the email counterpart of the session drawer's `IconRow`.
 *
 * **The drawer's rounded icon tile is deliberately not reproduced.** Gmail strips inline
 * `<svg>` and Outlook's Word renderer never supported it, so the icon would be a hole in
 * the layout for a large share of readers; an icon font is worse. What actually carries
 * the drawer's look is the rhythm — small grey label, bold value, muted hint — and that
 * survives everywhere.
 */
export function InfoRow({ label, value, hint, tone = "neutral" }: InfoRowProps) {
  return (
    <table
      cellPadding={0}
      cellSpacing={0}
      border={0}
      width="100%"
      role="presentation"
      style={{ borderCollapse: "collapse", width: "100%", marginTop: "14px" }}
    >
      <tbody>
        <tr>
          <td>
            <div
              style={{
                color: COLORS.gray500,
                fontSize: "13px",
                lineHeight: "18px",
              }}
            >
              {label}
            </div>
            <div
              style={{
                marginTop: "1px",
                color: VALUE_COLOR[tone],
                fontSize: "16px",
                fontWeight: 600,
                lineHeight: "22px",
              }}
            >
              {value}
              {hint ? (
                <span style={{ color: COLORS.gray500, fontWeight: 400 }}> · {hint}</span>
              ) : null}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
