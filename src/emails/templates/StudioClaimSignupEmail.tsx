import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioClaimSignupEmailProps {
  studioName: string;
  loginLink: string;
}

export function StudioClaimSignupEmail({ studioName, loginLink }: StudioClaimSignupEmailProps) {
  return (
    <BaseEmailLayout
      preview={`Utwórz konto i przejmij studio: ${studioName}`}
      title="Twoje studio zostało dodane"
      subtitle={`Profil studia ${studioName} został utworzony na platformie joga.yoga.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Utwórz bezpłatne konto, aby przejąć kontrolę nad profilem studia{" "}
        <strong>{studioName}</strong> — edytować dane, sale, ofertę i zdjęcia.
      </Text>
      <CallToAction href={loginLink}>Zarejestruj się i przejmij studio</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego studia, możesz zignorować tę wiadomość.
      </Text>
    </BaseEmailLayout>
  );
}

StudioClaimSignupEmail.PreviewProps = {
  studioName: "Yoga Space",
  loginLink: "https://joga.yoga/account/login?email=wlasciciel%40studio.pl",
} as StudioClaimSignupEmailProps;

export default StudioClaimSignupEmail;
