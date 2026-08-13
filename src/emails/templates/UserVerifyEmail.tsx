import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserVerifyEmailProps {
  confirmLink: string;
  isResend?: boolean;
}

export function UserVerifyEmail({ confirmLink, isResend = false }: UserVerifyEmailProps) {
  return (
    <BaseEmailLayout
      preview="Potwierdź swój adres e-mail"
      title="Potwierdź adres e-mail"
      subtitle={
        isResend
          ? "Wysłaliśmy nowy link weryfikacyjny, aby dokończyć aktywację konta."
          : "Witamy w joga.yoga. Potwierdź e-mail i dołącz do naszej społeczności."
      }
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Potwierdź adres e-mail, żeby bezpiecznie korzystać z konta i otrzymywać ważne informacje o
        swoich rezerwacjach.
      </Text>
      <CallToAction href={confirmLink}>Potwierdź e-mail</CallToAction>
    </BaseEmailLayout>
  );
}

UserVerifyEmail.PreviewProps = {
  confirmLink: "https://wy.app/auth/verify-email?token=preview-token",
  isResend: false,
} as UserVerifyEmailProps;

export default UserVerifyEmail;
