import { Hr, Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";
import { formatDatePl } from "@/emails/utils/formatDatePl";

export interface AccountDeletionAdminEmailProps {
  requestId: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export function AccountDeletionAdminEmail({
  requestId,
  email,
  contactInfo,
  message,
  createdAt,
}: AccountDeletionAdminEmailProps) {
  const createdAtFormatted = formatDatePl(createdAt);

  return (
    <BaseEmailLayout
      preview="Prośba o usunięcie konta"
      title="Prośba o usunięcie konta"
      subtitle="Użytkownik poprosił o usunięcie konta i przekazał szczegóły."
    >
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>ID:</strong> {requestId}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Email:</strong> {email || "-"}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Dane kontaktowe:</strong> {contactInfo || "-"}
      </Text>
      <Hr className="my-4 border-gray-200" />
      <Section className="rounded-xl bg-gray-100 px-4 py-4">
        <Text className="m-0 text-xs uppercase tracking-[0.08em] text-gray-500">Wiadomość</Text>
        <Text className="m-0 whitespace-pre-wrap text-sm leading-6 text-gray-800">{message}</Text>
      </Section>
      <Text className="m-0 mt-5 text-xs leading-5 text-gray-500">
        Utworzono: {createdAtFormatted}
      </Text>
    </BaseEmailLayout>
  );
}

AccountDeletionAdminEmail.PreviewProps = {
  requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
  email: "user@example.com",
  contactInfo: "@telegram",
  message: "Prośba o usunięcie konta oraz powiązanych danych.",
  createdAt: "2026-02-20T12:00:00Z",
} as AccountDeletionAdminEmailProps;

export default AccountDeletionAdminEmail;
