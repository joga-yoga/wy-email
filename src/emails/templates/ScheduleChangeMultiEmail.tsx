import { Hr, Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import type { SessionChangeCardData } from "@/emails/components/SessionChangeCard";
import { SessionChangeCard } from "@/emails/components/SessionChangeCard";
import type { StudioRowData } from "@/emails/components/StudioRow";
import { StudioRow } from "@/emails/components/StudioRow";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { COLORS } from "@/emails/theme";

export interface ScheduleChangeMultiEmailProps extends StudioRowData {
  classTitle?: string | null;
  scheduleLink?: string | null;
  scheduleLinkLabel?: string | null;
  /** One of the seven class hues; anything else falls back to grey. */
  color?: string | null;
  sessions: SessionChangeCardData[];
}

/** `3 terminy` / `5 terminów` — Polish plurals are not a suffix rule. */
function terminy(n: number): string {
  if (n === 1) return "1 termin";
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${n} terminy`;
  return `${n} terminów`;
}

/**
 * Several sessions changed in one edit.
 *
 * **Summary first, list second.** The failure this template exists to avoid is reading
 * like N separate notices glued together — so the counts and the affected class come
 * before any individual session. A mixed list (some cancelled, some moved, some with a
 * new instructor) is the normal case, not an edge case.
 */
export function ScheduleChangeMultiEmail({
  classTitle,
  scheduleLink,
  scheduleLinkLabel,
  color,
  sessions,
  ...studio
}: ScheduleChangeMultiEmailProps) {
  const cancelled = sessions.filter((s) => s.changeType === "cancelled").length;
  const instructorChanged = sessions.filter((s) => s.changeType === "instructor_changed").length;
  const moved = sessions.length - cancelled - instructorChanged;

  const parts: string[] = [];
  if (moved > 0) parts.push(`nowa godzina: ${moved}`);
  if (cancelled > 0) parts.push(`odwołane: ${cancelled}`);
  if (instructorChanged > 0) parts.push(`zmiana prowadzenia: ${instructorChanged}`);

  return (
    <BaseEmailLayout
      preview={`Zmiany w grafiku — ${terminy(sessions.length)}`}
      title="Zmiany w grafiku"
      subtitle={[classTitle, studio.studioName].filter(Boolean).join(" · ") || undefined}
    >
      <Text style={{ margin: 0, color: COLORS.gray700, fontSize: "16px", lineHeight: "26px" }}>
        {classTitle ? (
          <>
            Zmiany w zajęciach <strong>{classTitle}</strong> obejmują{" "}
            <strong>{terminy(sessions.length)}</strong>, na które masz rezerwację.
          </>
        ) : (
          <>
            Zmiany obejmują <strong>{terminy(sessions.length)}</strong>, na które masz rezerwację.
          </>
        )}
      </Text>

      {parts.length > 0 ? (
        <Text
          style={{ margin: "6px 0 0", color: COLORS.gray500, fontSize: "14px", lineHeight: "22px" }}
        >
          {parts.join(" · ")}
        </Text>
      ) : null}

      <Hr style={{ margin: "16px 0 4px", borderColor: COLORS.gray200 }} />

      {/* No `classTitle` on the cards: every session here belongs to the same class, the
          heading already names it, and repeating it N times buries the dates that
          actually differ. */}
      {sessions.map((session, index) => (
        <SessionChangeCard
          key={`${session.date ?? "session"}-${index}`}
          session={{ color, ...session }}
        />
      ))}

      <StudioRow {...studio} />

      {scheduleLink ? (
        <CallToAction href={scheduleLink}>
          {scheduleLinkLabel?.trim() || "Zobacz grafik"}
        </CallToAction>
      ) : (
        <Text
          style={{
            margin: "20px 0 0",
            color: COLORS.gray600,
            fontSize: "14px",
            lineHeight: "24px",
          }}
        >
          Pełny grafik znajdziesz w swoim koncie joga.yoga.
        </Text>
      )}
    </BaseEmailLayout>
  );
}

ScheduleChangeMultiEmail.PreviewProps = {
  classTitle: "Joga dla początkujących",
  studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
  studioName: "Święta Krowa Studio Jogi i Ruchu",
  studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
  studioUrl: "https://joga.yoga/studio/swieta-krowa",
  scheduleLink: "https://joga.yoga/account/bookings",
  color: "blue",
  sessions: [
    {
      date: "2026-09-03T18:00:00Z",
      changeType: "rescheduled",
      oldStartTime: "2026-09-03T17:00:00Z",
      newStartTime: "2026-09-03T18:00:00Z",
      endTime: "2026-09-03T19:15:00Z",
      instructorName: "Oleg",
      instructorId: "9b1f6c8e-2a44-4e0b-8a4b-6a2f0c1d7e10",
    },
    {
      date: "2026-09-10T17:00:00Z",
      changeType: "instructor_changed",
      endTime: "2026-09-10T18:15:00Z",
      instructorName: "Anna",
      instructorId: "3c7d2e91-8b55-4f1a-9c2d-7e3f1a2b4c5d",
      previousInstructorName: "Oleg",
    },
    { date: "2026-09-17T17:00:00Z", changeType: "cancelled", endTime: "2026-09-17T18:15:00Z" },
  ],
} as ScheduleChangeMultiEmailProps;

export default ScheduleChangeMultiEmail;
