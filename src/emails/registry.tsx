import { render } from "@react-email/render";
import type { ReactElement } from "react";

import { AccountDeletionAdminEmail } from "@/emails/templates/AccountDeletionAdminEmail";
import { ContactRequestAdminEmail } from "@/emails/templates/ContactRequestAdminEmail";
import { CrmOtpEmail } from "@/emails/templates/CrmOtpEmail";
import { EventContactRequestEmail } from "@/emails/templates/EventContactRequestEmail";
import { InstructorClaimExistingEmail } from "@/emails/templates/InstructorClaimExistingEmail";
import { InstructorClaimSignupEmail } from "@/emails/templates/InstructorClaimSignupEmail";
import { InstructorContactConfirmationEmail } from "@/emails/templates/InstructorContactConfirmationEmail";
import { InstructorContactRequestEmail } from "@/emails/templates/InstructorContactRequestEmail";
import { OrderAdminNotificationEmail } from "@/emails/templates/OrderAdminNotificationEmail";
import { OrderCustomerConfirmationEmail } from "@/emails/templates/OrderCustomerConfirmationEmail";
import { OrderPartnerNotificationEmail } from "@/emails/templates/OrderPartnerNotificationEmail";
import { UserResetPasswordEmail } from "@/emails/templates/UserResetPasswordEmail";
import { UserVerifyEmail } from "@/emails/templates/UserVerifyEmail";
import type { TemplateDataByName, TemplateName } from "@/emails/types";

export class TemplateRenderError extends Error {
  status: number;
  details?: string[];

  constructor(message: string, status: number, details?: string[]) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

interface TemplateDefinition<K extends TemplateName> {
  label: string;
  sampleData: TemplateDataByName[K];
  validate: (input: unknown) => TemplateDataByName[K];
  component: (data: TemplateDataByName[K]) => ReactElement;
}

const asRecord = (value: unknown): Record<string, unknown> => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TemplateRenderError("Invalid payload", 400, ["templateData must be an object"]);
  }

  return value as Record<string, unknown>;
};

const parseRequiredString = (record: Record<string, unknown>, key: string): string => {
  const value = record[key];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new TemplateRenderError("Invalid payload", 400, [`${key} must be a non-empty string`]);
  }
  return value;
};

const parseOptionalString = (
  record: Record<string, unknown>,
  key: string,
): string | null | undefined => {
  const value = record[key];
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  if (typeof value !== "string") {
    throw new TemplateRenderError("Invalid payload", 400, [`${key} must be a string or null`]);
  }
  return value;
};

const parseOptionalBoolean = (
  record: Record<string, unknown>,
  key: string,
): boolean | undefined => {
  const value = record[key];
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "boolean") {
    throw new TemplateRenderError("Invalid payload", 400, [`${key} must be a boolean`]);
  }
  return value;
};

const parseRequiredNumber = (record: Record<string, unknown>, key: string): number => {
  const value = record[key];
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new TemplateRenderError("Invalid payload", 400, [`${key} must be a number`]);
  }
  return value;
};

const definitions: { [K in TemplateName]: TemplateDefinition<K> } = {
  user_verify_email: {
    label: "Potwierdzenie adresu e-mail",
    sampleData: {
      confirmLink: "https://wy.app/auth/verify-email?token=sample-token",
      isResend: false,
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        confirmLink: parseRequiredString(record, "confirmLink"),
        isResend: parseOptionalBoolean(record, "isResend"),
      };
    },
    component: (data) => <UserVerifyEmail {...data} />,
  },
  user_reset_password: {
    label: "Reset hasła użytkownika",
    sampleData: {
      resetLink: "https://wy.app/reset-password?token=sample-token",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        resetLink: parseRequiredString(record, "resetLink"),
      };
    },
    component: (data) => <UserResetPasswordEmail {...data} />,
  },
  crm_otp_code: {
    label: "Kod OTP CRM",
    sampleData: {
      code: "593204",
      ttlMinutes: 10,
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        code: parseRequiredString(record, "code"),
        ttlMinutes: parseRequiredNumber(record, "ttlMinutes"),
      };
    },
    component: (data) => <CrmOtpEmail {...data} />,
  },
  contact_request_admin: {
    label: "Zapytanie kontaktowe (admin)",
    sampleData: {
      requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
      email: "user@example.com",
      contactInfo: "@telegram",
      message: "Dzień dobry, proszę o kontakt w sprawie mojego wyjazdu.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        requestId: parseRequiredString(record, "requestId"),
        email: parseOptionalString(record, "email"),
        contactInfo: parseOptionalString(record, "contactInfo"),
        message: parseRequiredString(record, "message"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <ContactRequestAdminEmail {...data} />,
  },
  event_contact_request: {
    label: "Zapytanie o wydarzenie",
    sampleData: {
      requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
      eventTitle: "Weekendowy wyjazd jogowy w górach",
      eventUrl: "https://joga.yoga/wyjazdy/weekendowy-wyjazd-jogowy-w-gorach",
      eventType: "retreat",
      email: "anna@example.com",
      contactInfo: "+48 500 600 700",
      message: "Dzień dobry, chciałabym zapytać o dostępność miejsc i poziom praktyki.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        requestId: parseRequiredString(record, "requestId"),
        eventTitle: parseRequiredString(record, "eventTitle"),
        eventUrl: parseRequiredString(record, "eventUrl"),
        eventType: parseRequiredString(record, "eventType"),
        email: parseOptionalString(record, "email"),
        contactInfo: parseOptionalString(record, "contactInfo"),
        message: parseRequiredString(record, "message"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <EventContactRequestEmail {...data} />,
  },
  instructor_contact_request: {
    label: "Wiadomość do instruktora",
    sampleData: {
      requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
      instructorName: "Anna Kowalska",
      instructorUrl: "https://joga.yoga/instruktor/anna-kowalska",
      email: "kontakt@example.com",
      contactInfo: "+48 500 600 700",
      message: "Dzień dobry, chciałabym zapytać o zajęcia indywidualne i dostępne terminy.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        requestId: parseRequiredString(record, "requestId"),
        instructorName: parseRequiredString(record, "instructorName"),
        instructorUrl: parseRequiredString(record, "instructorUrl"),
        email: parseOptionalString(record, "email"),
        contactInfo: parseOptionalString(record, "contactInfo"),
        message: parseRequiredString(record, "message"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <InstructorContactRequestEmail {...data} />,
  },
  instructor_contact_confirmation: {
    label: "Potwierdzenie wiadomości do instruktora (użytkownik)",
    sampleData: {
      instructorName: "Anna Kowalska",
      instructorUrl: "https://joga.yoga/instruktor/anna-kowalska",
      message: "Dzień dobry, chciałabym zapytać o zajęcia indywidualne i dostępne terminy.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        instructorName: parseRequiredString(record, "instructorName"),
        instructorUrl: parseRequiredString(record, "instructorUrl"),
        message: parseRequiredString(record, "message"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <InstructorContactConfirmationEmail {...data} />,
  },
  account_deletion_admin: {
    label: "Prośba o usunięcie konta (admin)",
    sampleData: {
      requestId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
      email: "user@example.com",
      contactInfo: "@telegram",
      message: "Proszę o usunięcie mojego konta oraz powiązanych danych.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        requestId: parseRequiredString(record, "requestId"),
        email: parseOptionalString(record, "email"),
        contactInfo: parseOptionalString(record, "contactInfo"),
        message: parseRequiredString(record, "message"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <AccountDeletionAdminEmail {...data} />,
  },
  order_customer_confirmation: {
    label: "Potwierdzenie rezerwacji (uczestnik)",
    sampleData: {
      eventTitle: "Weekendowy wyjazd jogowy w górach",
      eventType: "retreat",
      bookingId: "f8bdf96f-c55c-47de-a0c0-a0e1c0dcafe1",
      customerName: "Anna Kowalska",
      email: "alex@example.com",
      preferredContact: "Email",
      customerNote: "Proszę o informacje o wolnych pokojach dwuosobowych.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        eventTitle: parseRequiredString(record, "eventTitle"),
        eventType: parseRequiredString(record, "eventType"),
        bookingId: parseRequiredString(record, "bookingId"),
        customerName: parseOptionalString(record, "customerName"),
        email: parseRequiredString(record, "email"),
        preferredContact: parseOptionalString(record, "preferredContact"),
        customerNote: parseOptionalString(record, "customerNote"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <OrderCustomerConfirmationEmail {...data} />,
  },
  order_admin_notification: {
    label: "Nowa rezerwacja (admin)",
    sampleData: {
      eventTitle: "Weekendowy wyjazd jogowy w górach",
      eventType: "retreat",
      bookingId: "f8bdf96f-c55c-47de-a0c0-a0e1c0dcafe1",
      customerName: "Anna Kowalska",
      email: "alex@example.com",
      preferredContact: "Email",
      customerNote: "Proszę o informacje o wolnych pokojach dwuosobowych.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        eventTitle: parseRequiredString(record, "eventTitle"),
        eventType: parseRequiredString(record, "eventType"),
        bookingId: parseRequiredString(record, "bookingId"),
        customerName: parseOptionalString(record, "customerName"),
        email: parseRequiredString(record, "email"),
        preferredContact: parseOptionalString(record, "preferredContact"),
        customerNote: parseOptionalString(record, "customerNote"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <OrderAdminNotificationEmail {...data} />,
  },
  order_partner_notification: {
    label: "Nowa rezerwacja (partner)",
    sampleData: {
      eventTitle: "Weekendowy wyjazd jogowy w górach",
      eventType: "retreat",
      bookingId: "f8bdf96f-c55c-47de-a0c0-a0e1c0dcafe1",
      customerName: "Anna Kowalska",
      email: "alex@example.com",
      preferredContact: "Email",
      customerNote: "Proszę o informacje o wolnych pokojach dwuosobowych.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        eventTitle: parseRequiredString(record, "eventTitle"),
        eventType: parseRequiredString(record, "eventType"),
        bookingId: parseRequiredString(record, "bookingId"),
        customerName: parseOptionalString(record, "customerName"),
        email: parseRequiredString(record, "email"),
        preferredContact: parseOptionalString(record, "preferredContact"),
        customerNote: parseOptionalString(record, "customerNote"),
        createdAt: parseRequiredString(record, "createdAt"),
      };
    },
    component: (data) => <OrderPartnerNotificationEmail {...data} />,
  },
  instructor_claim_existing: {
    label: "Przejmij profil instruktora (konto istnieje)",
    sampleData: {
      instructorName: "Anna Kowalska",
      claimLink: "https://joga.yoga/konto/logowanie?email=anna%40example.com",
      eventTitle: "Weekendowy warsztat jogi",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        instructorName: parseRequiredString(record, "instructorName"),
        claimLink: parseRequiredString(record, "claimLink"),
        eventTitle: parseOptionalString(record, "eventTitle"),
      };
    },
    component: (data) => <InstructorClaimExistingEmail {...data} />,
  },
  instructor_claim_signup: {
    label: "Przejmij profil instruktora (nowe konto)",
    sampleData: {
      instructorName: "Marek Nowak",
      loginLink: "https://joga.yoga/konto/logowanie?email=marek%40example.com",
      eventTitle: "Weekendowy warsztat jogi",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        instructorName: parseRequiredString(record, "instructorName"),
        loginLink: parseRequiredString(record, "loginLink"),
        eventTitle: parseOptionalString(record, "eventTitle"),
      };
    },
    component: (data) => <InstructorClaimSignupEmail {...data} />,
  },
};

export const templateNames = Object.keys(definitions) as TemplateName[];

export const getTemplateDefinition = <K extends TemplateName>(templateName: K) =>
  definitions[templateName];

export const getTemplatePreviews = () =>
  templateNames.map((templateName) => ({
    templateName,
    label: definitions[templateName].label,
    sampleData: definitions[templateName].sampleData,
  }));

export async function renderTemplateHtml(
  templateName: string,
  templateData: unknown,
): Promise<string> {
  if (!(templateName in definitions)) {
    throw new TemplateRenderError("Template not found", 404);
  }

  const typedTemplateName = templateName as TemplateName;
  const definition = definitions[typedTemplateName];
  const data = definition.validate(templateData);
  const renderComponent = definition.component as (props: typeof data) => ReactElement;

  return render(renderComponent(data));
}
