import { Section, Text } from "@react-email/components";

import { BaseEmailLayout } from "@/emails/layouts/BaseEmailLayout";

export interface CrmOtpEmailProps {
  code: string;
  ttlMinutes: number;
}

export function CrmOtpEmail({ code, ttlMinutes }: CrmOtpEmailProps) {
  return (
    <BaseEmailLayout
      preview="Twój jednorazowy kod CRM"
      title="Kod weryfikacyjny CRM"
      subtitle="Wpisz ten kod, aby bezpiecznie dokończyć logowanie."
    >
      <Section className="rounded-xl bg-gray-100 px-4 py-5">
        <Text className="m-0 text-center font-mono text-4xl font-bold tracking-[0.35em] text-gray-800">
          {code}
        </Text>
      </Section>
      <Text className="m-0 mt-6 text-base leading-7 text-gray-700">
        Kod jest ważny przez {ttlMinutes} minut. Dla bezpieczeństwa nie udostępniaj go nikomu.
      </Text>
    </BaseEmailLayout>
  );
}

CrmOtpEmail.PreviewProps = {
  code: "593204",
  ttlMinutes: 10,
} as CrmOtpEmailProps;

export default CrmOtpEmail;
