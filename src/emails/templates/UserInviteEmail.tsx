import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface UserInviteEmailProps {
  studioName?: string | null;
  loginLink: string;
}

/**
 * A studio's reception desk registered a walk-in who had no account. The account already
 * exists (with a password nobody has ever seen) and the booking or pass is already
 * attached to it — this email is only about being able to log in.
 *
 * Copy note: impersonal "Dodano Cię" rather than any "zostałeś/zostałaś" form. Polish
 * adjectives force a gender the system does not know.
 */
export function UserInviteEmail({ studioName, loginLink }: UserInviteEmailProps) {
  const buttonColor = "#50505a";
  const studioLabel = studioName ?? "studio";

  return (
    <BaseEmailLayout
      preview="Twoje konto joga.yoga jest gotowe"
      title="Twoje konto jest gotowe"
      subtitle={`Konto zostało utworzone w recepcji: ${studioLabel}.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Recepcja <strong>{studioLabel}</strong> założyła dla Ciebie konto joga.yoga. Rezerwacja lub
        karnet są już do niego przypisane.
      </Text>
      <Text className="m-0 mt-4 text-base leading-7 text-gray-700">
        Ustaw hasło, aby zobaczyć swoje zajęcia i karnety w jednym miejscu.
      </Text>
      <CallToAction href={loginLink}>Ustaw hasło</CallToAction>
    </BaseEmailLayout>
  );
}

UserInviteEmail.PreviewProps = {
  studioName: "Yoga Space",
  loginLink: "https://joga.yoga/account/login?email=klient%40example.com",
} as UserInviteEmailProps;

export default UserInviteEmail;
