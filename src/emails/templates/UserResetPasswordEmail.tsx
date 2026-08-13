import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserResetPasswordEmailProps {
  resetLink: string;
}

export function UserResetPasswordEmail({ resetLink }: UserResetPasswordEmailProps) {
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
      <CallToAction href={resetLink}>Zmień hasło</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli to nie Ty, zignoruj tę wiadomość. Twoje obecne hasło pozostanie bez zmian.
      </Text>
    </BaseEmailLayout>
  );
}

UserResetPasswordEmail.PreviewProps = {
  resetLink: "https://wy.app/reset-password?token=preview-token",
} as UserResetPasswordEmailProps;

export default UserResetPasswordEmail;
