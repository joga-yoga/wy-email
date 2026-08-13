import { Hr, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface StudioVerificationAdminEmailProps {
  draftId: string;
  studioId: string;
  claimantEmail: string;
  draftKind: string;
}

/**
 * Internal, addressed to the ops mailbox: somebody claimed a generated studio profile and
 * it now needs a human review. Legibility is the bar here — no design polish required.
 */
export function StudioVerificationAdminEmail({
  draftId,
  studioId,
  claimantEmail,
  draftKind,
}: StudioVerificationAdminEmailProps) {
  return (
    <BaseEmailLayout
      preview="Studio do weryfikacji"
      title="Studio do weryfikacji"
      subtitle="Profil studia został przejęty i czeka na przegląd."
    >
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Draft:</strong> {draftId}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Studio:</strong> {studioId}
      </Text>
      <Hr className="my-4 border-gray-200" />
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Konto przejmujące:</strong> {claimantEmail}
      </Text>
      <Text className="m-0 text-sm leading-6 text-gray-700">
        <strong>Typ draftu:</strong> {draftKind}
      </Text>
    </BaseEmailLayout>
  );
}

StudioVerificationAdminEmail.PreviewProps = {
  draftId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
  studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
  claimantEmail: "wlasciciel@studio.pl",
  draftKind: "generated",
} as StudioVerificationAdminEmailProps;

export default StudioVerificationAdminEmail;
