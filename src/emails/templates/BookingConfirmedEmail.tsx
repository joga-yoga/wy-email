import { Section, Text } from "@react-email/components";

import { CLASS_COLOR_600, isClassColor } from "@/emails/classColors";
import { CallToAction } from "@/emails/components/CallToAction";
import { CancellationChip } from "@/emails/components/CancellationChip";
import { InfoRow } from "@/emails/components/InfoRow";
import type { InstructorRowData } from "@/emails/components/InstructorRow";
import { InstructorRow } from "@/emails/components/InstructorRow";
import type { LocationSectionData } from "@/emails/components/LocationSection";
import { LocationSection } from "@/emails/components/LocationSection";
import { SectionHeading } from "@/emails/components/SectionHeading";
import type { StudioRowData } from "@/emails/components/StudioRow";
import { StudioRow } from "@/emails/components/StudioRow";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { COLORS } from "@/emails/theme";
import {
  formatDayPlSentence,
  formatDeadlinePl,
  formatDurationPl,
  formatTimePl,
} from "@/emails/utils/formatDatePl";

export interface BookingConfirmedEmailProps
  extends StudioRowData, InstructorRowData, LocationSectionData {
  classTitle?: string | null;
  color?: string | null;
  startTime: string;
  endTime?: string | null;
  roomName?: string | null;
  /** Already-composed funding line — "Opłacone karnetem", "Wejście jednorazowe", … */
  fundingLabel?: string | null;
  /** ISO. Absent means the studio's policy is always-free or unconfigured. */
  freeCancellationDeadline?: string | null;
  bookingUrl?: string | null;
}

/**
 * Booking confirmation for a class session, laid out like the app's session detail
 * drawer: the booked banner, the class title, then the facts a person actually needs
 * before showing up — when, how long, which room, what it was paid with, and until when
 * it can be cancelled for free — then who teaches it and where.
 *
 * This is the email somebody reopens on the way to the studio, so everything that
 * matters is in the body. There is no "log in to see the details" indirection.
 */
export function BookingConfirmedEmail({
  classTitle,
  color,
  startTime,
  endTime,
  roomName,
  instructorName,
  instructorId,
  instructorImageId,
  instructorShortBio,
  instructorUrl,
  locationAddress,
  mapsUrl,
  fundingLabel,
  freeCancellationDeadline,
  bookingUrl,
  ...studio
}: BookingConfirmedEmailProps) {
  const accent = isClassColor(color) ? CLASS_COLOR_600[color] : COLORS.brandGreen700;
  const duration = formatDurationPl(startTime, endTime);
  const timeRange = endTime
    ? `${formatTimePl(startTime)} – ${formatTimePl(endTime)}`
    : formatTimePl(startTime);

  return (
    <BaseEmailLayout
      preview={`Rezerwacja potwierdzona${classTitle ? ` — ${classTitle}` : ""}`}
      title="Rezerwacja potwierdzona"
      subtitle={[classTitle, studio.studioName].filter(Boolean).join(" · ") || undefined}
    >
      {/* The drawer's booked banner, in brand green. */}
      <Section
        style={{
          borderRadius: "12px",
          backgroundColor: COLORS.greenTint,
          padding: "12px 16px",
        }}
      >
        <Text
          style={{
            margin: 0,
            color: COLORS.brandGreen800,
            fontSize: "15px",
            fontWeight: 600,
            lineHeight: "20px",
          }}
        >
          Masz rezerwację na te zajęcia
        </Text>
        {fundingLabel ? (
          <Text
            style={{
              margin: "2px 0 0",
              color: COLORS.brandGreen800,
              fontSize: "13px",
              lineHeight: "18px",
            }}
          >
            {fundingLabel}
          </Text>
        ) : null}
      </Section>

      {/* Title with the class's colour bar, the same cue as the session card. */}
      <table
        cellPadding={0}
        cellSpacing={0}
        border={0}
        width="100%"
        role="presentation"
        style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}
      >
        <tbody>
          <tr>
            <td
              width={4}
              style={{ width: "4px", backgroundColor: accent, fontSize: 0, lineHeight: 0 }}
            >
              &nbsp;
            </td>
            <td style={{ paddingLeft: "12px" }}>
              <div
                style={{
                  color: COLORS.gray800,
                  fontSize: "22px",
                  fontWeight: 700,
                  lineHeight: "28px",
                }}
              >
                {classTitle ?? "Zajęcia"}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <InfoRow label="Termin" value={formatDayPlSentence(startTime)} />
      <InfoRow label="Godzina" value={timeRange} hint={duration || undefined} />
      {roomName ? <InfoRow label="Sala" value={roomName} /> : null}
      {/* No "Opłacone" row: the banner above already states it, and repeating a fact two
          lines apart reads as two different facts. */}

      <CancellationChip deadline={freeCancellationDeadline} />

      {instructorName ? (
        <>
          <SectionHeading>Instruktor</SectionHeading>
          <InstructorRow
            instructorName={instructorName}
            instructorId={instructorId}
            instructorImageId={instructorImageId}
            instructorShortBio={instructorShortBio}
            instructorUrl={instructorUrl}
          />
        </>
      ) : null}

      {studio.studioName ? (
        <>
          <SectionHeading>Studio</SectionHeading>
          <StudioRow {...studio} />
        </>
      ) : null}

      <LocationSection locationAddress={locationAddress} mapsUrl={mapsUrl} />

      {bookingUrl ? <CallToAction href={bookingUrl}>Zobacz rezerwację</CallToAction> : null}
    </BaseEmailLayout>
  );
}

BookingConfirmedEmail.PreviewProps = {
  classTitle: "Joga dla początkujących",
  color: "green",
  startTime: "2026-09-03T18:00:00Z",
  endTime: "2026-09-03T19:15:00Z",
  roomName: "Sala Lotos",
  instructorName: "Oleg",
  instructorId: "9b1f6c8e-2a44-4e0b-8a4b-6a2f0c1d7e10",
  instructorShortBio: "Joga jest częścią mojego życia od wielu lat",
  instructorUrl: "https://joga.yoga/instruktor/oleg",
  fundingLabel: "Opłacone karnetem",
  freeCancellationDeadline: "2026-09-03T10:00:00Z",
  bookingUrl: "https://joga.yoga/account/bookings",
  studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
  studioName: "Święta Krowa Studio Jogi i Ruchu",
  studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
  studioUrl: "https://joga.yoga/studio/swieta-krowa",
  locationAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=%C5%81%C4%85kowa+3%2F5",
} as BookingConfirmedEmailProps;

export default BookingConfirmedEmail;
