import { Button, Link, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioClaimSignupEmailProps {
  studioName: string;
  loginLink: string;
}

export function StudioClaimSignupEmail({
  studioName,
  loginLink,
}: StudioClaimSignupEmailProps) {
  const buttonColor = "#50505a";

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
      <Button
        href={loginLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Zarejestruj się i przejmij studio
      </Button>
      <Text className="m-0 mt-6 text-sm leading-6 text-gray-600">
        Jeśli przycisk nie działa, skopiuj ten link:
      </Text>
      <Link href={loginLink} className="text-sm underline" style={{ color: buttonColor }}>
        {loginLink}
      </Link>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego studia, możesz zignorować tę wiadomość.
      </Text>
    </BaseEmailLayout>
  );
}

StudioClaimSignupEmail.PreviewProps = {
  studioName: "Yoga Space",
  loginLink: "https://joga.yoga/konto/logowanie?email=wlasciciel%40studio.pl",
} as StudioClaimSignupEmailProps;

export default StudioClaimSignupEmail;
