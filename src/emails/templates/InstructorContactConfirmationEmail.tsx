import { Hr, Link, Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { formatDatePl } from "@/emails/utils/formatDatePl";

export interface InstructorContactConfirmationEmailProps {
  instructorName: string;
  instructorUrl: string;
  message: string;
  createdAt: string;
}

export function InstructorContactConfirmationEmail({
  instructorName,
  instructorUrl,
  message,
  createdAt,
}: InstructorContactConfirmationEmailProps) {
  const createdAtFormatted = formatDatePl(createdAt);

  return (
    <BaseEmailLayout
      preview={`Twoja wiadomość do instruktora ${instructorName} została wysłana`}
      title="Dziękujemy za wiadomość"
      subtitle={`Przekazaliśmy Twoją wiadomość do instruktora ${instructorName}.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Twoja wiadomość została pomyślnie przesłana. Instruktor skontaktuje się z Tobą tak szybko,
        jak to możliwe.
      </Text>

      <Text className="m-0 mt-5 text-sm leading-6 text-gray-700">
        <strong>Instruktor:</strong>{" "}
        <Link href={instructorUrl} className="underline" style={{ color: "#50505a" }}>
          {instructorName}
        </Link>
      </Text>

      <Section className="mt-4 rounded-xl bg-gray-100 px-4 py-4">
        <Text className="m-0 text-xs uppercase tracking-[0.08em] text-gray-500">
          Twoja wiadomość
        </Text>
        <Text className="m-0 mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-800">
          {message}
        </Text>
      </Section>

      <Hr className="my-5 border-gray-200" />

      <Text className="m-0 text-xs leading-5 text-gray-500">Wysłano: {createdAtFormatted}</Text>
    </BaseEmailLayout>
  );
}

InstructorContactConfirmationEmail.PreviewProps = {
  instructorName: "Anna Kowalska",
  instructorUrl: "https://joga.yoga/instruktor/anna-kowalska",
  message: "Dzień dobry, chciałabym zapytać o zajęcia indywidualne i dostępne terminy.",
  createdAt: "2026-02-20T12:00:00Z",
} as InstructorContactConfirmationEmailProps;

export default InstructorContactConfirmationEmail;
