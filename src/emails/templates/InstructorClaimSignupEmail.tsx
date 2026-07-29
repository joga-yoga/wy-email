import { Button, Link, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface InstructorClaimSignupEmailProps {
  instructorName: string;
  loginLink: string;
  eventTitle?: string | null;
}

export function InstructorClaimSignupEmail({
  instructorName,
  loginLink,
  eventTitle,
}: InstructorClaimSignupEmailProps) {
  const buttonColor = "#50505a";

  return (
    <BaseEmailLayout
      preview={`Utwórz konto i przejmij swój profil: ${instructorName}`}
      title="Zostałeś/aś dodany/a jako instruktor"
      subtitle={
        eventTitle
          ? `Twój profil instruktora ${instructorName} został dodany do: ${eventTitle}.`
          : `Twój profil instruktora ${instructorName} został dodany na platformie joga.yoga.`
      }
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Utwórz bezpłatne konto, aby przejąć kontrolę nad swoim profilem{" "}
        <strong>{instructorName}</strong> — edytować opis, zdjęcia i bio.
      </Text>
      <Button
        href={loginLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Zarejestruj się i przejmij profil
      </Button>
      <Text className="m-0 mt-6 text-sm leading-6 text-gray-600">
        Jeśli przycisk nie działa, skopiuj ten link:
      </Text>
      <Link href={loginLink} className="text-sm underline" style={{ color: buttonColor }}>
        {loginLink}
      </Link>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego profilu, możesz zignorować tę wiadomość — zostaniesz nadal
        widoczny/a jako instruktor na wydarzeniu.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorClaimSignupEmail.PreviewProps = {
  instructorName: "Marek Nowak",
  loginLink: "https://joga.yoga/konto/logowanie?email=marek%40example.com",
  eventTitle: "Weekendowy warsztat jogi",
} as InstructorClaimSignupEmailProps;

export default InstructorClaimSignupEmail;
