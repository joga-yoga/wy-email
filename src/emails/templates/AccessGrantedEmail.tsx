import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface AccessGrantedEmailProps {
  resourceName?: string | null;
  roleLabel: string;
  grantedByName?: string | null;
  panelLink: string;
}

/**
 * Somebody was given access to a studio, an event, or an instructor profile.
 *
 * Deliberately an *announcement*, not a consent request — unlike OrganizerInviteEmail.
 * Being given access harms nobody and takes effect immediately; only public credit needs
 * the other party's agreement. So there is nothing here to accept, and the copy says so.
 */
export function AccessGrantedEmail({
  resourceName,
  roleLabel,
  grantedByName,
  panelLink,
}: AccessGrantedEmailProps) {
  const label = resourceName ?? "zasobu";

  return (
    <BaseEmailLayout
      preview="Otrzymujesz dostęp"
      title="Otrzymujesz dostęp"
      subtitle={grantedByName ? `Dostęp nadany przez: ${grantedByName}.` : undefined}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Otrzymujesz dostęp do <strong>{label}</strong> w roli <strong>{roleLabel}</strong>.
      </Text>
      <Text className="m-0 mt-4 text-base leading-7 text-gray-700">
        Dostęp działa od razu — nie musisz nic potwierdzać.
      </Text>
      <CallToAction href={panelLink}>Przejdź do panelu</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Jeśli uważasz, że to pomyłka, skontaktuj się z osobą, która nadała Ci dostęp.
      </Text>
    </BaseEmailLayout>
  );
}

AccessGrantedEmail.PreviewProps = {
  resourceName: "Yoga Space",
  roleLabel: "recepcja",
  grantedByName: "Anna Kowalska",
  panelLink: "https://joga.yoga/account/partner",
} as AccessGrantedEmailProps;

export default AccessGrantedEmail;
