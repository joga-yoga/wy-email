import { Button, Link, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioClaimExistingEmailProps {
  studioName: string;
  loginLink: string;
}

export function StudioClaimExistingEmail({
  studioName,
  loginLink,
}: StudioClaimExistingEmailProps) {
  const buttonColor = "#50505a";

  return (
    <BaseEmailLayout
      preview={`Przejmij swoje studio: ${studioName}`}
      title="Twoje studio zostało dodane"
      subtitle={`Profil studia ${studioName} został utworzony na platformie joga.yoga.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Zaloguj się, aby przejąć kontrolę nad profilem studia{" "}
        <strong>{studioName}</strong> — edytować dane, sale, ofertę i zdjęcia.
      </Text>
      <Button
        href={loginLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Zaloguj się i przejmij studio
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

StudioClaimExistingEmail.PreviewProps = {
  studioName: "Yoga Space",
  loginLink: "https://joga.yoga/konto/logowanie?email=wlasciciel%40studio.pl",
} as StudioClaimExistingEmailProps;

export default StudioClaimExistingEmail;
