import { Column, Row, Section, Text } from "@react-email/components";

import { CLASS_COLOR_600, isClassColor } from "@/emails/classColors";
import { Avatar } from "@/emails/components/Avatar";
import { COLORS } from "@/emails/theme";
import { formatDayPl, formatDurationPl, formatTimePl } from "@/emails/utils/formatDatePl";

export interface SessionChangeCardData {
  /** ISO. The session's own date — the new one for a reschedule. */
  date?: string | null;
  changeType: string;
  oldStartTime?: string | null;
  newStartTime?: string | null;
  /** ISO end of the session, used only to show a duration. */
  endTime?: string | null;
  classTitle?: string | null;
  /** One of the seven class hues. Anything else falls back to grey. */
  color?: string | null;
  instructorName?: string | null;
  instructorId?: string | null;
  instructorImageId?: string | null;
  previousInstructorName?: string | null;
}

/**
 * The schedule-change session row, deliberately mirroring the frontend's `SessionCard`
 * (`wy-frontend/src/app/(public)/studio/[slug]/schedule/components/SessionCard.tsx`):
 * struck-through old time above the new one, a colour bar, the class title, the
 * instructor line, and a state pill. A recipient who has seen the app should recognise
 * this at a glance rather than read it as an unrelated notice.
 *
 * **Built from tables, not flexbox.** React Email's `Row`/`Column` compile to
 * `<table>`/`<td>`, which is the only layout Outlook's Word renderer handles reliably —
 * `display:flex` and `gap` are simply dropped there. Every style is inline for the same
 * reason: there is no stylesheet to cascade from once the HTML is in an inbox.
 *
 * Degradations accepted: `border-radius` squares off in older Outlook, and the colour
 * bar is a 4px table cell rather than a rounded rule. Both still read correctly.
 */
export function SessionChangeCard({ session }: { session: SessionChangeCardData }) {
  const {
    date,
    changeType,
    oldStartTime,
    newStartTime,
    endTime,
    classTitle,
    color,
    instructorName,
    instructorId,
    instructorImageId,
    previousInstructorName,
  } = session;

  const isCancelled = changeType === "cancelled";
  // The class's own colour, exactly as the app's session card shows it — that is the
  // recognition cue. A cancelled session drops it for red: the state outranks the
  // identity, which is what the app does too (it swaps to the muted/cancelled treatment
  // rather than keeping the class colour).
  const accent = isCancelled
    ? COLORS.red600
    : isClassColor(color)
      ? CLASS_COLOR_600[color]
      : COLORS.gray400;

  const effectiveStart = newStartTime ?? date ?? "";
  const showOldTime = Boolean(oldStartTime && newStartTime && oldStartTime !== newStartTime);
  const duration = formatDurationPl(effectiveStart, endTime);
  const substitution = Boolean(previousInstructorName && previousInstructorName !== instructorName);

  return (
    <Section
      style={{
        marginTop: "12px",
        border: `1px solid ${isCancelled ? COLORS.red200 : COLORS.gray200}`,
        borderRadius: "12px",
        backgroundColor: isCancelled ? COLORS.red50 : COLORS.white,
      }}
    >
      <Row>
        {/* Time column — the thing a reader scans for first. */}
        <Column
          align="center"
          valign="middle"
          style={{ width: "84px", padding: "12px 4px 12px 12px" }}
        >
          {showOldTime ? (
            <Text
              style={{
                margin: 0,
                color: COLORS.gray400,
                fontSize: "12px",
                lineHeight: "16px",
                textDecoration: "line-through",
              }}
            >
              {formatTimePl(oldStartTime!)}
            </Text>
          ) : null}
          <Text
            style={{
              margin: 0,
              color: isCancelled ? COLORS.gray400 : COLORS.gray800,
              fontSize: "22px",
              fontWeight: 600,
              lineHeight: "28px",
              textDecoration: isCancelled ? "line-through" : "none",
            }}
          >
            {formatTimePl(effectiveStart)}
          </Text>
          {duration ? (
            <Text
              style={{ margin: 0, color: COLORS.gray400, fontSize: "12px", lineHeight: "16px" }}
            >
              {duration}
            </Text>
          ) : null}
        </Column>

        {/* Colour bar. A table cell with a background, since a 4px rounded div does not
            survive Outlook. */}
        <Column style={{ width: "4px", backgroundColor: accent, fontSize: 0, lineHeight: 0 }}>
          &nbsp;
        </Column>

        <Column valign="middle" style={{ padding: "12px" }}>
          {/* The class title is only shown when it varies. In a multi-session email every
              card belongs to the same class — one apply covers one schedule — so
              repeating it N times is noise, and the *day* is what distinguishes the rows.
              The heading already names the class. */}
          {classTitle ? (
            <>
              <Text
                style={{
                  margin: 0,
                  color: COLORS.gray500,
                  fontSize: "12px",
                  lineHeight: "16px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {formatDayPl(effectiveStart)}
              </Text>
              <Text
                style={{
                  margin: "2px 0 0",
                  color: isCancelled ? COLORS.gray500 : COLORS.gray800,
                  fontSize: "16px",
                  fontWeight: 600,
                  lineHeight: "22px",
                  textDecoration: isCancelled ? "line-through" : "none",
                }}
              >
                {classTitle}
              </Text>
            </>
          ) : (
            /* No strike-through here, unlike the title branch above: this line is a
               date, and striking a date reads as "the date is wrong" rather than "the
               class is cancelled". The struck time, the red panel and the pill already
               carry that. */
            <Text
              style={{
                margin: 0,
                color: isCancelled ? COLORS.gray500 : COLORS.gray800,
                fontSize: "16px",
                fontWeight: 600,
                lineHeight: "22px",
              }}
            >
              {formatDayPl(effectiveStart)}
            </Text>
          )}

          {/* Avatar + name as a two-cell table. The app renders this as a flex row; flex
              is dropped by Outlook, so the same reading order comes from a table. */}
          {instructorName ? (
            <table
              cellPadding={0}
              cellSpacing={0}
              border={0}
              role="presentation"
              style={{ marginTop: "6px", borderCollapse: "collapse" }}
            >
              <tbody>
                <tr>
                  <td valign="middle" style={{ paddingRight: "6px" }}>
                    <Avatar
                      seed={instructorId ?? instructorName}
                      name={instructorName}
                      imageId={instructorImageId}
                      size={20}
                    />
                  </td>
                  <td
                    valign="middle"
                    style={{
                      color: COLORS.gray600,
                      fontSize: "14px",
                      lineHeight: "20px",
                    }}
                  >
                    {instructorName}
                  </td>
                </tr>
              </tbody>
            </table>
          ) : null}

          {substitution ? (
            <Text
              style={{
                margin: "2px 0 0",
                color: COLORS.gray400,
                fontSize: "12px",
                lineHeight: "16px",
              }}
            >
              Zastępstwo za{" "}
              <span style={{ textDecoration: "line-through" }}>{previousInstructorName}</span>
            </Text>
          ) : null}

          <StatePill changeType={changeType} />
        </Column>
      </Row>
    </Section>
  );
}

/** The state badge. Nouns only — see the copy rules in the backend renderer module. */
function StatePill({ changeType }: { changeType: string }) {
  const label =
    changeType === "cancelled"
      ? "Odwołane"
      : changeType === "instructor_changed"
        ? "Zmiana prowadzenia"
        : "Nowa godzina";

  const isCancelled = changeType === "cancelled";

  return (
    <Text
      style={{
        margin: "8px 0 0",
        display: "inline-block",
        borderRadius: "9999px",
        padding: "3px 10px",
        backgroundColor: isCancelled ? COLORS.white : COLORS.greenTint,
        color: isCancelled ? COLORS.red600 : COLORS.brandGreen800,
        fontSize: "12px",
        fontWeight: 600,
        lineHeight: "16px",
      }}
    >
      {label}
    </Text>
  );
}
