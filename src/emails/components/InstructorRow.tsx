import { Link, Section } from "@react-email/components";

import { Avatar } from "@/emails/components/Avatar";
import { COLORS } from "@/emails/theme";

export interface InstructorRowData {
  instructorName?: string | null;
  instructorId?: string | null;
  instructorImageId?: string | null;
  instructorShortBio?: string | null;
  /** Absolute URL to the public profile. Without it the row renders unlinked. */
  instructorUrl?: string | null;
}

/**
 * The session drawer's instructor row: 48px avatar, name, one line of bio, chevron,
 * whole row clickable through to `/instruktor/[slug]`.
 *
 * The bio is truncated here rather than in the payload — the row has a fixed width and a
 * two-line bio breaks its rhythm, but the full text is a fact the row should not be the
 * only holder of. Truncation is presentation.
 */
export function InstructorRow({
  instructorName,
  instructorId,
  instructorImageId,
  instructorShortBio,
  instructorUrl,
}: InstructorRowData) {
  if (!instructorName) {
    return null;
  }

  const bio =
    instructorShortBio && instructorShortBio.length > 68
      ? `${instructorShortBio.slice(0, 68).trimEnd()}…`
      : instructorShortBio;

  const row = (
    <table
      cellPadding={0}
      cellSpacing={0}
      border={0}
      width="100%"
      role="presentation"
      style={{ borderCollapse: "collapse", width: "100%" }}
    >
      <tbody>
        <tr>
          <td valign="middle" width={48} style={{ width: "48px" }}>
            <Avatar
              seed={instructorId ?? instructorName}
              name={instructorName}
              imageId={instructorImageId}
              size={48}
            />
          </td>
          <td valign="middle" style={{ padding: "0 12px" }}>
            <div
              style={{
                color: COLORS.gray800,
                fontSize: "15px",
                fontWeight: 600,
                lineHeight: "20px",
              }}
            >
              {instructorName}
            </div>
            {bio ? (
              <div
                style={{
                  marginTop: "2px",
                  color: COLORS.gray500,
                  fontSize: "13px",
                  lineHeight: "18px",
                }}
              >
                {bio}
              </div>
            ) : null}
          </td>
          {instructorUrl ? (
            <td
              valign="middle"
              align="right"
              width={16}
              style={{ width: "16px", color: COLORS.gray500, fontSize: "18px", lineHeight: "18px" }}
            >
              ›
            </td>
          ) : null}
        </tr>
      </tbody>
    </table>
  );

  return (
    <Section style={{ marginTop: "12px" }}>
      {instructorUrl ? (
        <Link href={instructorUrl} style={{ textDecoration: "none", display: "block" }}>
          {row}
        </Link>
      ) : (
        row
      )}
    </Section>
  );
}
