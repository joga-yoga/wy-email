import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface InstructorRosterInviteEmailProps {
  studioName: string;
  instructorName?: string | null;
  inboxLink: string;
}

/**
 * WY-63's second invitation variant: an **established** instructor is invited onto a
 * studio's team.
 *
 * Nothing is being claimed — the profile already exists and is already theirs — so this
 * skips the what-is-joga.yoga preamble the claim emails carry and asks one question:
 * do you want to appear alongside this studio?
 */
export function InstructorRosterInviteEmail({
  studioName,
  instructorName,
  inboxLink,
}: InstructorRosterInviteEmailProps) {
  return (
    <BaseEmailLayout
      preview={`Zaproszenie do zespołu studia ${studioName}`}
      title={`Zaproszenie do zespołu: ${studioName}`}
      subtitle={`Studio ${studioName} chce dodać Twój profil do swojego zespołu.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        Po akceptacji studio <strong>{studioName}</strong> pojawi się na Twoim profilu publicznym
        {instructorName ? ` (${instructorName})` : ""}, a Twoje zajęcia w tym studiu będą widoczne w
        grafiku.
      </Text>
      <CallToAction href={inboxLink}>Zobacz zaproszenie</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Decyzja należy do Ciebie — zaproszenie można odrzucić, a Twój profil pozostanie bez zmian.
      </Text>
    </BaseEmailLayout>
  );
}

InstructorRosterInviteEmail.PreviewProps = {
  studioName: "Yoga Space",
  instructorName: "Anna Kowalska",
  inboxLink: "https://joga.yoga/account",
} as InstructorRosterInviteEmailProps;

export default InstructorRosterInviteEmail;
