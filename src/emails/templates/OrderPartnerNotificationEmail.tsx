import { Hr, Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { formatDatePl } from "@/emails/utils/formatDatePl";
import { getOrderEventCopy } from "@/emails/utils/getOrderEventCopy";

export interface OrderPartnerNotificationEmailProps {
  eventTitle: string;
  eventType: string;
  bookingId: string;
  customerName?: string | null;
  email: string;
  preferredContact?: string | null;
  customerNote?: string | null;
  createdAt: string;
}

export function OrderPartnerNotificationEmail({
  eventTitle,
  eventType,
  bookingId,
  customerName,
  email,
  preferredContact,
  customerNote,
  createdAt,
}: OrderPartnerNotificationEmailProps) {
  const createdAtFormatted = formatDatePl(createdAt);
  const eventCopy = getOrderEventCopy(eventType);

  return (
    <BaseEmailLayout
      preview={`Nowa rezerwacja ${eventCopy.entityLabelLower}: ${bookingId}`}
      title="Nowa rezerwacja od uczestnika"
      subtitle={`Uczestnik przesłał nowe zgłoszenie dotyczące ${eventCopy.yourEventGenitivePhrase}.`}
    >
      <Hr className="my-1 border-gray-200" />
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>{eventCopy.entityLabel}:</strong> {eventTitle}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Typ wydarzenia:</strong> {eventCopy.typeLabel}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>ID rezerwacji:</strong> {bookingId}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Imię i nazwisko:</strong> {customerName || "-"}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Email:</strong> {email}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Preferowany kontakt:</strong> {preferredContact || "-"}
      </Text>
      <Section className="mt-4 rounded-xl bg-gray-100 px-4 py-4">
        <Text className="m-0 text-xs uppercase tracking-[0.08em] text-gray-500">
          Wiadomość od uczestnika
        </Text>
        <Text className="m-0 mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-800">
          {customerNote || "-"}
        </Text>
      </Section>
      <Text className="m-0 mt-5 text-xs leading-5 text-gray-500">
        Utworzono: {createdAtFormatted}
      </Text>
    </BaseEmailLayout>
  );
}

OrderPartnerNotificationEmail.PreviewProps = {
  eventTitle: "Weekendowy wyjazd jogowy w górach",
  eventType: "retreat",
  bookingId: "f8bdf96f-c55c-47de-a0c0-a0e1c0dcafe1",
  customerName: "Anna Kowalska",
  email: "anna@example.com",
  preferredContact: "Email",
  customerNote: "Proszę o informacje o wolnych pokojach dwuosobowych.",
  createdAt: "2026-02-20T12:00:00Z",
} as OrderPartnerNotificationEmailProps;

export default OrderPartnerNotificationEmail;
