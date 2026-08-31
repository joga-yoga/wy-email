import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface InstructorClaimCreateProfileEmailProps {
  instructorName: string;
  loginLink: string;
  eventTitle?: string | null;
}

/**
 * WY-63's third invitation variant: the recipient has a joga.yoga account but **no**
 * instructor profile.
 *
 * They used to receive the claim-existing email, which tells them to "przejmij swój
 * profil" — take over a profile they do not have. The ask here is to create one.
 *
 * Copy is gender-neutral throughout, per the vocabulary rule: states are nouns, and no
 * sentence needs a gendered participle. The payload carries no gender, and guessing from
 * a first name misgenders real users.
 */
export function InstructorClaimCreateProfileEmail({
  instructorName,
  loginLink,
  eventTitle,
}: InstructorClaimCreateProfileEmailProps) {
  return (
    <BaseEmailLayout
      preview="Utwórz swój profil instruktora na joga.yoga"
      title="Utwórz swój profil instruktora"
      subtitle={
        eventTitle
          ? `Zaproszenie do prowadzenia zajęć: ${eventTitle}.`
          : "Masz już konto na joga.yoga — brakuje tylko profilu instruktora."
      }
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Profil instruktora <strong>{instructorName}</strong> czeka na uzupełnienie. Znajdziesz w nim
        swoje zajęcia, studia i grafik — wszystko w jednym miejscu.
      </Text>
      <CallToAction href={loginLink}>Utwórz profil instruktora</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli to pomyłka, wystarczy zignorować tę wiadomość. Bez potwierdzenia profil nie powstanie.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorClaimCreateProfileEmail.PreviewProps = {
  instructorName: "Anna Kowalska",
  loginLink: "https://joga.yoga/account/login?email=anna%40example.com",
  eventTitle: null,
} as InstructorClaimCreateProfileEmailProps;

export default InstructorClaimCreateProfileEmail;
