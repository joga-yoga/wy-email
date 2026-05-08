import { Hr, Link, Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { formatDatePl } from "@/emails/utils/formatDatePl";
import { getOrderEventCopy } from "@/emails/utils/getOrderEventCopy";

export interface EventContactRequestEmailProps {
  requestId: string;
  eventTitle: string;
  eventUrl: string;
  eventType: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export function EventContactRequestEmail({
  requestId,
  eventTitle,
  eventUrl,
  eventType,
  email,
  contactInfo,
  message,
  createdAt,
}: EventContactRequestEmailProps) {
  const createdAtFormatted = formatDatePl(createdAt);
  const eventCopy = getOrderEventCopy(eventType);

  return (
    <BaseEmailLayout
      preview={`Nowa wiadomość w sprawie: ${eventTitle}`}
      title="Nowa wiadomość od użytkownika"
      subtitle={`Ktoś wysłał wiadomość dotyczącą ${eventCopy.yourEventGenitivePhrase}.`}
    >
      <Section className="rounded-xl bg-gray-100 px-4 py-4">
        <Text className="m-0 text-xs uppercase tracking-[0.08em] text-gray-500">
          Wiadomość od użytkownika
        </Text>
        <Text className="m-0 mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-800">
          {message}
        </Text>
      </Section>

      <Hr className="my-5 border-gray-200" />

      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Email użytkownika:</strong> {email || "-"}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Dane kontaktowe:</strong> {contactInfo || "-"}
      </Text>

      <Text className="m-0 mt-5 text-sm leading-6 text-gray-700">
        <strong>{eventCopy.entityLabel}:</strong>{" "}
        <Link href={eventUrl} className="underline" style={{ color: "#50505a" }}>
          {eventTitle}
        </Link>
      </Text>

      <Text className="m-0 mt-6 text-xs leading-5 text-gray-500">
        Utworzono: {createdAtFormatted} · ID zgłoszenia: {requestId}
      </Text>
    </BaseEmailLayout>
  );
}

EventContactRequestEmail.PreviewProps = {
  requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
  eventTitle: "Weekendowy wyjazd jogowy w górach",
  eventUrl: "https://wyjazdy.yoga/retreats/weekendowy-wyjazd-jogowy-w-gorach",
  eventType: "retreat",
  email: "anna@example.com",
  contactInfo: "+48 500 600 700",
  message: "Dzień dobry, chciałabym zapytać o dostępność miejsc i poziom praktyki.",
  createdAt: "2026-02-20T12:00:00Z",
} as EventContactRequestEmailProps;

export default EventContactRequestEmail;
