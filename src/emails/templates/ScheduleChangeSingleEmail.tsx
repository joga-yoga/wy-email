import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { SessionChangeCard } from "@/emails/components/SessionChangeCard";
import type { StudioRowData } from "@/emails/components/StudioRow";
import { StudioRow } from "@/emails/components/StudioRow";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { COLORS } from "@/emails/theme";

export interface ScheduleChangeSingleEmailProps extends StudioRowData {
  classTitle?: string | null;
  scheduleLink?: string | null;
  scheduleLinkLabel?: string | null;
  /** One of the seven class hues; anything else falls back to grey. */
  color?: string | null;
  changeType: string;
  date?: string | null;
  oldStartTime?: string | null;
  newStartTime?: string | null;
  endTime?: string | null;
  instructorName?: string | null;
  instructorId?: string | null;
  instructorImageId?: string | null;
  previousInstructorName?: string | null;
}

/**
 * One session changed. A different template from the multi-session one on purpose: a
 * single change read through a list template is bureaucratic, and a twelve-session
 * change read through this one is twelve emails.
 *
 * The header answers "which studio, which class, what happened" before the card repeats
 * it in scannable form — the recipient may be reading a notification bar, not the body.
 *
 * Copy: states are nouns, constructions are impersonal. No "zostałeś/zostałaś" forms.
 */
export function ScheduleChangeSingleEmail({
  classTitle,
  scheduleLink,
  scheduleLinkLabel,
  color,
  changeType,
  date,
  oldStartTime,
  newStartTime,
  endTime,
  instructorName,
  instructorId,
  instructorImageId,
  previousInstructorName,
  ...studio
}: ScheduleChangeSingleEmailProps) {
  const isCancelled = changeType === "cancelled";
  const isInstructorChange = changeType === "instructor_changed";

  const title = isCancelled
    ? "Odwołanie zajęć"
    : isInstructorChange
      ? "Zmiana prowadzenia"
      : "Zmiana terminu";

  const lead = isCancelled
    ? "Te zajęcia nie odbędą się. Rezerwacja na ten termin jest już nieaktualna."
    : isInstructorChange
      ? "Zajęcia odbędą się bez zmian w terminie — zmienia się osoba prowadząca."
      : "Zajęcia odbędą się w nowym terminie.";

  return (
    <BaseEmailLayout
      preview={`${title}${classTitle ? ` — ${classTitle}` : ""}`}
      title={title}
      subtitle={[classTitle, studio.studioName].filter(Boolean).join(" · ") || undefined}
    >
      <Text style={{ margin: 0, color: COLORS.gray700, fontSize: "16px", lineHeight: "26px" }}>
        {lead}
      </Text>

      <SessionChangeCard
        session={{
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
        }}
      />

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
          Szczegóły znajdziesz w swoim koncie joga.yoga.
        </Text>
      )}
    </BaseEmailLayout>
  );
}

ScheduleChangeSingleEmail.PreviewProps = {
  classTitle: "Joga dla początkujących",
  studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
  studioName: "Święta Krowa Studio Jogi i Ruchu",
  studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
  studioUrl: "https://joga.yoga/studio/swieta-krowa",
  scheduleLink: "https://joga.yoga/account/bookings",
  color: "blue",
  changeType: "rescheduled",
  date: "2026-09-03T18:00:00Z",
  oldStartTime: "2026-09-03T17:00:00Z",
  newStartTime: "2026-09-03T18:00:00Z",
  endTime: "2026-09-03T19:15:00Z",
  instructorName: "Oleg",
  instructorId: "9b1f6c8e-2a44-4e0b-8a4b-6a2f0c1d7e10",
} as ScheduleChangeSingleEmailProps;

export default ScheduleChangeSingleEmail;
