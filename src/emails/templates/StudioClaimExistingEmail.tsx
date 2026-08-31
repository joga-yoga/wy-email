import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioClaimExistingEmailProps {
  studioName: string;
  loginLink: string;
  /** WY-64 case 2: which instructor added this studio. Without it the message
   *  reads as unsolicited mail about a studio the recipient never registered. */
  invitedByInstructorName?: string | null;
}

export function StudioClaimExistingEmail({
  studioName,
  loginLink,
  invitedByInstructorName,
}: StudioClaimExistingEmailProps) {
  return (
    <BaseEmailLayout
      preview={`Przejmij swoje studio: ${studioName}`}
      title="Twoje studio zostało dodane"
      subtitle={`Profil studia ${studioName} został utworzony na platformie joga.yoga.`}
    >
      {invitedByInstructorName ? (
        <Text className="m-0 mb-3 text-base leading-7 text-gray-700">
          Studio zostało dodane do joga.yoga przez: <strong>{invitedByInstructorName}</strong> —
          jako miejsce prowadzenia zajęć.
        </Text>
      ) : null}
      <Text className="m-0 text-base leading-7 text-gray-700">
        Zaloguj się, aby przejąć kontrolę nad profilem studia <strong>{studioName}</strong> —
        edytować dane, sale, ofertę i zdjęcia.
      </Text>
      <CallToAction href={loginLink}>Zaloguj się i przejmij studio</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego studia, możesz zignorować tę wiadomość.
      </Text>
    </BaseEmailLayout>
  );
}

StudioClaimExistingEmail.PreviewProps = {
  studioName: "Yoga Space",
  loginLink: "https://joga.yoga/account/login?email=wlasciciel%40studio.pl",
} as StudioClaimExistingEmailProps;

export default StudioClaimExistingEmail;
