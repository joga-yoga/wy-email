import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface OrganizerInviteEmailProps {
  eventTitle?: string | null;
  organizerName?: string | null;
  eventLink: string;
}

/**
 * Somebody added this account as a co-organizer of an event. The link is pending until
 * it is accepted, so this is a consent request, not an announcement.
 */
export function OrganizerInviteEmail({
  eventTitle,
  organizerName,
  eventLink,
}: OrganizerInviteEmailProps) {
  const buttonColor = "#50505a";
  const eventLabel = eventTitle ?? "wydarzenie";

  return (
    <BaseEmailLayout
      preview="Zaproszenie do współorganizacji"
      title="Zaproszenie do współorganizacji"
      subtitle={organizerName ? `Zaproszenie od: ${organizerName}.` : undefined}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Dodano Cię jako współorganizatora wydarzenia <strong>{eventLabel}</strong>.
      </Text>
      <Text className="m-0 mt-4 text-base leading-7 text-gray-700">
        Zaproszenie czeka na Twoją zgodę — wydarzenie pojawi się publicznie z Twoim udziałem dopiero
        po jej udzieleniu.
      </Text>
      <CallToAction href={eventLink}>Zobacz zaproszenie</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz współorganizować tego wydarzenia, możesz zignorować tę wiadomość.
      </Text>
    </BaseEmailLayout>
  );
}

OrganizerInviteEmail.PreviewProps = {
  eventTitle: "Weekendowy warsztat jogi",
  organizerName: "Yoga Space",
  eventLink: "https://joga.yoga/account/wydarzenia",
} as OrganizerInviteEmailProps;

export default OrganizerInviteEmail;
