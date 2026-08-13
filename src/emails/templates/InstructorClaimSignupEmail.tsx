import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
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
      <CallToAction href={loginLink}>Zarejestruj się i przejmij profil</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego profilu, możesz zignorować tę wiadomość — zostaniesz nadal
        widoczny/a jako instruktor na wydarzeniu.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorClaimSignupEmail.PreviewProps = {
  instructorName: "Marek Nowak",
  loginLink: "https://joga.yoga/account/login?email=marek%40example.com",
  eventTitle: "Weekendowy warsztat jogi",
} as InstructorClaimSignupEmailProps;

export default InstructorClaimSignupEmail;
