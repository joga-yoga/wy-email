import { Button, Link, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserResetPasswordEmailProps {
  resetLink: string;
}

export function UserResetPasswordEmail({ resetLink }: UserResetPasswordEmailProps) {
  const buttonColor = "#50505a";

  return (
    <BaseEmailLayout
      preview="Zmień hasło do konta"
      title="Prośba o reset hasła"
      subtitle="Skorzystaj z bezpiecznego linku, aby ustawić nowe hasło."
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Otrzymaliśmy prośbę o zmianę hasła. Jeśli to Ty, kliknij przycisk poniżej i ustaw nowe
        hasło.
      </Text>
      <Button
        href={resetLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Zmień hasło
      </Button>
      <Text className="m-0 mt-6 text-sm leading-6 text-gray-600">
        Jeśli to nie Ty, zignoruj tę wiadomość. Twoje obecne hasło pozostanie bez zmian.
      </Text>
      <Link href={resetLink} className="text-sm underline" style={{ color: buttonColor }}>
        {resetLink}
      </Link>
    </BaseEmailLayout>
  );
}

UserResetPasswordEmail.PreviewProps = {
  resetLink: "https://wy.app/reset-password?token=preview-token",
} as UserResetPasswordEmailProps;

export default UserResetPasswordEmail;
