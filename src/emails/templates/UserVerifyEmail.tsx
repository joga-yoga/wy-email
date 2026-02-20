import { Button, Link, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserVerifyEmailProps {
  confirmLink: string;
  isResend?: boolean;
}

export function UserVerifyEmail({ confirmLink, isResend = false }: UserVerifyEmailProps) {
  const buttonColor = "#50505a";

  return (
    <BaseEmailLayout
      preview="Potwierdź swój adres e-mail"
      title="Potwierdź adres e-mail"
      subtitle={
        isResend
          ? "Wysłaliśmy nowy link weryfikacyjny dla Twojego konta."
          : "Witamy w wyjazdy.yoga. Jedno potwierdzenie i możesz działać dalej."
      }
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Potwierdź adres e-mail, aby zabezpieczyć konto i kontynuować korzystanie z platformy
        wyjazdy.yoga.
      </Text>
      <Button
        href={confirmLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Potwierdź e-mail
      </Button>
      <Text className="m-0 mt-6 text-sm leading-6 text-gray-600">
        Jeśli przycisk nie działa, skopiuj ten link:
      </Text>
      <Link href={confirmLink} className="text-sm underline" style={{ color: buttonColor }}>
        {confirmLink}
      </Link>
    </BaseEmailLayout>
  );
}

UserVerifyEmail.PreviewProps = {
  confirmLink: "https://wy.app/auth/verify-email?token=preview-token",
  isResend: false,
} as UserVerifyEmailProps;

export default UserVerifyEmail;
