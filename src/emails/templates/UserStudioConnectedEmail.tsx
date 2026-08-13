import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserStudioConnectedEmailProps {
  studioName?: string | null;
  accountLink: string;
}

/**
 * The reception desk registered a walk-in who turned out to already have a joga.yoga
 * account — just no history at this studio. Staff never learns that (the reception-desk
 * privacy rule), but the account holder should be told something was added for them.
 */
export function UserStudioConnectedEmail({
  studioName,
  accountLink,
}: UserStudioConnectedEmailProps) {
  const buttonColor = "#50505a";
  const studioLabel = studioName ?? "studio";

  return (
    <BaseEmailLayout
      preview="Nowy wpis na Twoim koncie joga.yoga"
      title="Nowy wpis na Twoim koncie"
      subtitle={`Dodano go w recepcji: ${studioLabel}.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Recepcja <strong>{studioLabel}</strong> dopisała rezerwację lub karnet do Twojego konta
        joga.yoga.
      </Text>
      <CallToAction href={accountLink}>Zobacz swoje konto</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli to pomyłka, odpowiedz na tę wiadomość.
      </Text>
    </BaseEmailLayout>
  );
}

UserStudioConnectedEmail.PreviewProps = {
  studioName: "Yoga Space",
  accountLink: "https://joga.yoga/account",
} as UserStudioConnectedEmailProps;

export default UserStudioConnectedEmail;
