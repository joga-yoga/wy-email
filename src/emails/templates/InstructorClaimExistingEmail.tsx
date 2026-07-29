import { Button, Link, Text } from "@react-email/components";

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
  const buttonColor = "#50505a";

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
      <Button
        href={claimLink}
        className="mt-6 rounded-lg px-6 py-3 text-sm font-semibold text-white no-underline"
        style={{ backgroundColor: buttonColor }}
      >
        Przejmij profil
      </Button>
      <Text className="m-0 mt-6 text-sm leading-6 text-gray-600">
        Jeśli przycisk nie działa, skopiuj ten link:
      </Text>
      <Link href={claimLink} className="text-sm underline" style={{ color: buttonColor }}>
        {claimLink}
      </Link>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli nie chcesz przejąć tego profilu, możesz zignorować tę wiadomość — zostaniesz nadal
        widoczny/a jako instruktor na wydarzeniu.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorClaimExistingEmail.PreviewProps = {
  instructorName: "Anna Kowalska",
  claimLink: "https://joga.yoga/konto/logowanie?email=anna%40example.com",
  eventTitle: "Weekendowy warsztat jogi",
} as InstructorClaimExistingEmailProps;

export default InstructorClaimExistingEmail;
