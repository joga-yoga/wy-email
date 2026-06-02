import { Hr, Link, Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { formatDatePl } from "@/emails/utils/formatDatePl";

export interface InstructorContactRequestEmailProps {
  requestId: string;
  instructorName: string;
  instructorUrl: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export function InstructorContactRequestEmail({
  requestId,
  instructorName,
  instructorUrl,
  email,
  contactInfo,
  message,
  createdAt,
}: InstructorContactRequestEmailProps) {
  const createdAtFormatted = formatDatePl(createdAt);

  return (
    <BaseEmailLayout
      preview={`Nowa wiadomość do instruktora: ${instructorName}`}
      title="Nowa wiadomość do instruktora"
      subtitle="Ktoś wysłał wiadomość przez publiczny profil instruktora."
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
        <strong>Instruktor:</strong>{" "}
        <Link href={instructorUrl} className="underline" style={{ color: "#50505a" }}>
          {instructorName}
        </Link>
      </Text>

      <Text className="m-0 mt-6 text-xs leading-5 text-gray-500">
        Utworzono: {createdAtFormatted} · ID zgłoszenia: {requestId}
      </Text>
    </BaseEmailLayout>
  );
}

InstructorContactRequestEmail.PreviewProps = {
  requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
  instructorName: "Anna Kowalska",
  instructorUrl: "https://joga.yoga/instruktor/anna-kowalska",
  email: "kontakt@example.com",
  contactInfo: "+48 500 600 700",
  message: "Dzień dobry, chciałabym zapytać o zajęcia indywidualne i dostępne terminy.",
  createdAt: "2026-02-20T12:00:00Z",
} as InstructorContactRequestEmailProps;

export default InstructorContactRequestEmail;
