import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface InstructorClaimExistingEmailProps {
  instructorName: string;
  claimLink: string;
  eventTitle?: string | null;
}

export function InstructorClaimExistingEmail({
  instructorName,
  claimLink,
  eventTitle,
}: InstructorClaimExistingEmailProps) {
  return (
    <BaseEmailLayout
      preview={`Przejmij swój profil instruktora: ${instructorName}`}
      title="Przejmij swój profil instruktora"
      subtitle={
        eventTitle
          ? `Zostałeś/aś dodany/a jako instruktor w kontekście: ${eventTitle}.`
          : `Zostałeś/aś dodany/a jako instruktor na platformie joga.yoga.`
      }
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Kliknij poniższy przycisk, aby zalogować się i przejąć kontrolę nad swoim profilem{" "}
        <strong>{instructorName}</strong>.
      </Text>
      <CallToAction href={claimLink}>Przejmij profil</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego profilu, możesz zignorować tę wiadomość — zostaniesz nadal
        widoczny/a jako instruktor na wydarzeniu.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorClaimExistingEmail.PreviewProps = {
  instructorName: "Anna Kowalska",
  claimLink: "https://joga.yoga/account/login?email=anna%40example.com",
  eventTitle: "Weekendowy warsztat jogi",
} as InstructorClaimExistingEmailProps;

export default InstructorClaimExistingEmail;
