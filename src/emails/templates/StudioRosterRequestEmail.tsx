import { Text } from "@react-email/components";

import { CallToAction } from "@/emails/components/CallToAction";
import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioRosterRequestEmailProps {
  studioName: string;
  instructorName: string;
  instructorSlug?: string | null;
  inboxLink: string;
}

/**
 * WY-64 case 3, addressed to the studio: an instructor says they teach here.
 *
 * Before this existed the roster link was written silently, so a studio had no way to
 * learn there was a decision waiting — and no way to refuse.
 */
export function StudioRosterRequestEmail({
  studioName,
  instructorName,
  instructorSlug,
  inboxLink,
}: StudioRosterRequestEmailProps) {
  return (
    <BaseEmailLayout
      preview={`${instructorName} — prośba o dołączenie do studia ${studioName}`}
      title="Prośba o dołączenie do zespołu"
      subtitle={`${instructorName} prowadzi zajęcia w studiu ${studioName}.`}
    >
      <Text className="m-0 text-base leading-7 text-gray-700">
        <strong>{instructorName}</strong> prosi o dodanie do zespołu studia{" "}
        <strong>{studioName}</strong>. Po akceptacji ta osoba pojawi się na publicznej stronie
        studia i będzie dostępna w grafiku.
      </Text>
      {instructorSlug ? (
        <Text className="m-0 mt-2 text-sm leading-6 text-gray-500">
          Profil publiczny: joga.yoga/i/{instructorSlug}
        </Text>
      ) : null}
      <CallToAction href={inboxLink}>Zobacz prośbę</CallToAction>
      <Text className="m-0 mt-4 text-xs leading-5 text-gray-500">
        Prośbę można odrzucić. Bez akceptacji nikt nie pojawi się na stronie studia.
      </Text>
    </BaseEmailLayout>
  );
}

StudioRosterRequestEmail.PreviewProps = {
  studioName: "Yoga Space",
  instructorName: "Anna Kowalska",
  instructorSlug: "anna-kowalska",
  inboxLink: "https://joga.yoga/account",
} as StudioRosterRequestEmailProps;

export default StudioRosterRequestEmail;
