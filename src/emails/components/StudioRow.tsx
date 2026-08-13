import { Img, Link, Section } from "@react-email/components";

import { CLASS_COLOR_700, hashSeedToClassColor } from "@/emails/classColors";
import { COLORS } from "@/emails/theme";

export interface StudioRowData {
  studioId?: string | null;
  studioName?: string | null;
  studioAddress?: string | null;
  studioImageId?: string | null;
  /** Absolute URL to the studio profile. Without it the row renders unlinked. */
  studioUrl?: string | null;
}

const LOGO_SIZE = 48;

/**
 * The studio identity row, mirroring the app's `StudioCard`: logo, name, address,
 * trailing chevron, whole row clickable through to `/studio/[slug]`.
 *
 * Differences forced by email, each deliberate:
 * - The logo is **contain-fitted on white** (`c_pad,b_white`) exactly as the app does —
 *   studio logos are wordmarks, and `c_fill` would crop them. Corner rounding is baked in
 *   with `r_12` rather than CSS, so it survives Outlook.
 * - The chevron is the `›` character, not an icon. Gmail strips inline `<svg>` and
 *   Outlook's Word renderer never had it; a glyph renders everywhere.
 * - When images are blocked, the `<Img>` shows the studio name as `alt` over its hashed
 *   hue, so the row still reads as a studio rather than a broken image.
 */
export function StudioRow({
  studioId,
  studioName,
  studioAddress,
  studioImageId,
  studioUrl,
}: StudioRowData) {
  if (!studioName) {
    return null;
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const logoSrc =
    studioImageId && cloudName
      ? `https://res.cloudinary.com/${cloudName}/image/upload/` +
        `w_${LOGO_SIZE * 2},h_${LOGO_SIZE * 2},c_pad,b_white,r_12,f_png/${studioImageId}`
      : null;
  const fill = CLASS_COLOR_700[hashSeedToClassColor(studioId || studioName)];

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
          <td valign="middle" width={LOGO_SIZE} style={{ width: `${LOGO_SIZE}px` }}>
            {logoSrc ? (
              <Img
                src={logoSrc}
                alt={studioName}
                width={LOGO_SIZE}
                height={LOGO_SIZE}
                style={{
                  display: "block",
                  borderRadius: "12px",
                  backgroundColor: COLORS.white,
                }}
              />
            ) : (
              <table cellPadding={0} cellSpacing={0} border={0} role="presentation">
                <tbody>
                  <tr>
                    <td
                      align="center"
                      valign="middle"
                      width={LOGO_SIZE}
                      height={LOGO_SIZE}
                      style={{
                        width: `${LOGO_SIZE}px`,
                        height: `${LOGO_SIZE}px`,
                        borderRadius: "12px",
                        backgroundColor: fill,
                        color: COLORS.white,
                        fontSize: "18px",
                        fontWeight: 600,
                        lineHeight: `${LOGO_SIZE}px`,
                        textAlign: "center",
                      }}
                    >
                      {studioName.trim().charAt(0).toUpperCase()}
                    </td>
                  </tr>
                </tbody>
              </table>
            )}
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
              {studioName}
            </div>
            {studioAddress ? (
              <div
                style={{
                  marginTop: "2px",
                  color: COLORS.gray500,
                  fontSize: "12px",
                  lineHeight: "18px",
                }}
              >
                {studioAddress}
              </div>
            ) : null}
          </td>

          {studioUrl ? (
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
    <Section
      style={{
        marginTop: "16px",
        border: `1px solid ${COLORS.gray200}`,
        borderRadius: "12px",
        backgroundColor: COLORS.white,
        padding: "12px",
      }}
    >
      {studioUrl ? (
        <Link href={studioUrl} style={{ textDecoration: "none", display: "block" }}>
          {row}
        </Link>
      ) : (
        row
      )}
    </Section>
  );
}
