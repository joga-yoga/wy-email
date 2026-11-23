import { render } from "@react-email/render";
import type { ReactElement } from "react";

import { AccessGrantedEmail } from "@/emails/templates/AccessGrantedEmail";
import { AccountDeletionAdminEmail } from "@/emails/templates/AccountDeletionAdminEmail";
import { BookingConfirmedEmail } from "@/emails/templates/BookingConfirmedEmail";
import { ContactRequestAdminEmail } from "@/emails/templates/ContactRequestAdminEmail";
import { CrmOtpEmail } from "@/emails/templates/CrmOtpEmail";
import { EventContactRequestEmail } from "@/emails/templates/EventContactRequestEmail";
import { InstructorClaimCreateProfileEmail } from "@/emails/templates/InstructorClaimCreateProfileEmail";
import { InstructorClaimExistingEmail } from "@/emails/templates/InstructorClaimExistingEmail";
import { InstructorClaimSignupEmail } from "@/emails/templates/InstructorClaimSignupEmail";
import { InstructorContactConfirmationEmail } from "@/emails/templates/InstructorContactConfirmationEmail";
import { InstructorContactRequestEmail } from "@/emails/templates/InstructorContactRequestEmail";
import { InstructorRosterInviteEmail } from "@/emails/templates/InstructorRosterInviteEmail";
import { OrderAdminNotificationEmail } from "@/emails/templates/OrderAdminNotificationEmail";
import { OrderCustomerConfirmationEmail } from "@/emails/templates/OrderCustomerConfirmationEmail";
import { OrderPartnerNotificationEmail } from "@/emails/templates/OrderPartnerNotificationEmail";
import { OrganizerInviteEmail } from "@/emails/templates/OrganizerInviteEmail";
import { ScheduleChangeMultiEmail } from "@/emails/templates/ScheduleChangeMultiEmail";
import { ScheduleChangeSingleEmail } from "@/emails/templates/ScheduleChangeSingleEmail";
import { StudioClaimExistingEmail } from "@/emails/templates/StudioClaimExistingEmail";
import { StudioClaimSignupEmail } from "@/emails/templates/StudioClaimSignupEmail";
import { StudioRosterRequestEmail } from "@/emails/templates/StudioRosterRequestEmail";
import { StudioVerificationAdminEmail } from "@/emails/templates/StudioVerificationAdminEmail";
import { UserInviteEmail } from "@/emails/templates/UserInviteEmail";
import { UserResetPasswordEmail } from "@/emails/templates/UserResetPasswordEmail";
import { UserStudioConnectedEmail } from "@/emails/templates/UserStudioConnectedEmail";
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

/** The studio identity row, shared by every template that shows one. */
const parseStudioRow = (record: Record<string, unknown>) => ({
  studioId: parseOptionalString(record, "studioId"),
  studioName: parseOptionalString(record, "studioName"),
  studioAddress: parseOptionalString(record, "studioAddress"),
  studioImageId: parseOptionalString(record, "studioImageId"),
  studioUrl: parseOptionalString(record, "studioUrl"),
});

/** One changed session. Shared by the single- and multi-session schedule templates, so
 * the two cannot drift into accepting different shapes for the same thing. */
const parseSessionChange = (record: Record<string, unknown>) => ({
  changeType: parseRequiredString(record, "changeType"),
  date: parseOptionalString(record, "date"),
  oldStartTime: parseOptionalString(record, "oldStartTime"),
  newStartTime: parseOptionalString(record, "newStartTime"),
  endTime: parseOptionalString(record, "endTime"),
  instructorName: parseOptionalString(record, "instructorName"),
  instructorId: parseOptionalString(record, "instructorId"),
  instructorImageId: parseOptionalString(record, "instructorImageId"),
  previousInstructorName: parseOptionalString(record, "previousInstructorName"),
});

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
      email: "user@example.com",
      contactInfo: "@telegram",
      message: "Dzień dobry, proszę o kontakt w sprawie mojego wyjazdu.",
      createdAt: "2026-02-20T12:00:00Z",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        // Optional: the platform contact form stopped persisting a row when
        // `contact_requests` was dropped, so there is no id to quote.
        requestId: parseOptionalString(record, "requestId"),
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
  instructor_claim_create_profile: {
    label: "Utwórz profil instruktora (konto bez profilu)",
    sampleData: {
      instructorName: "Anna Kowalska",
      loginLink: "https://joga.yoga/account/login?email=anna%40example.com",
      eventTitle: null,
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        instructorName: parseRequiredString(record, "instructorName"),
        loginLink: parseRequiredString(record, "loginLink"),
        eventTitle: parseOptionalString(record, "eventTitle"),
      };
    },
    component: (data) => <InstructorClaimCreateProfileEmail {...data} />,
  },
  instructor_roster_invite: {
    label: "Zaproszenie do zespołu studia (do instruktora)",
    sampleData: {
      studioName: "Yoga Space",
      instructorName: "Anna Kowalska",
      inboxLink: "https://joga.yoga/account",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseRequiredString(record, "studioName"),
        instructorName: parseOptionalString(record, "instructorName"),
        inboxLink: parseRequiredString(record, "inboxLink"),
      };
    },
    component: (data) => <InstructorRosterInviteEmail {...data} />,
  },
  studio_roster_request: {
    label: "Prośba o dołączenie do studia (do studia)",
    sampleData: {
      studioName: "Yoga Space",
      instructorName: "Anna Kowalska",
      instructorSlug: "anna-kowalska",
      inboxLink: "https://joga.yoga/account",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseRequiredString(record, "studioName"),
        instructorName: parseRequiredString(record, "instructorName"),
        instructorSlug: parseOptionalString(record, "instructorSlug"),
        inboxLink: parseRequiredString(record, "inboxLink"),
      };
    },
    component: (data) => <StudioRosterRequestEmail {...data} />,
  },
  instructor_claim_existing: {
    label: "Przejmij profil instruktora (konto istnieje)",
    sampleData: {
      instructorName: "Anna Kowalska",
      claimLink: "https://joga.yoga/account/login?email=anna%40example.com",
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
      loginLink: "https://joga.yoga/account/login?email=marek%40example.com",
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
  // ⚠ These two templates existed but were never registered, so every
  // `studio_claim_*` render returned 404 Template not found. The outbox worker turns
  // that from "the fallback quietly went out" into a visible retryable failure, which
  // is how it was found.
  studio_claim_existing: {
    label: "Przejmij swoje studio (konto istnieje)",
    sampleData: {
      studioName: "Yoga Space",
      loginLink: "https://joga.yoga/account/login?email=wlasciciel%40studio.pl",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseRequiredString(record, "studioName"),
        loginLink: parseRequiredString(record, "loginLink"),
        invitedByInstructorName: parseOptionalString(record, "invitedByInstructorName"),
      };
    },
    component: (data) => <StudioClaimExistingEmail {...data} />,
  },
  studio_claim_signup: {
    label: "Przejmij swoje studio (nowe konto)",
    sampleData: {
      studioName: "Yoga Space",
      loginLink: "https://joga.yoga/account/login?email=wlasciciel%40studio.pl",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseRequiredString(record, "studioName"),
        loginLink: parseRequiredString(record, "loginLink"),
        invitedByInstructorName: parseOptionalString(record, "invitedByInstructorName"),
      };
    },
    component: (data) => <StudioClaimSignupEmail {...data} />,
  },
  user_invite: {
    label: "Konto założone w recepcji",
    sampleData: {
      studioName: "Yoga Space",
      loginLink: "https://joga.yoga/account/login?email=klient%40example.com",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseOptionalString(record, "studioName"),
        loginLink: parseRequiredString(record, "loginLink"),
      };
    },
    component: (data) => <UserInviteEmail {...data} />,
  },
  user_studio_connected: {
    label: "Nowy wpis na koncie (recepcja)",
    sampleData: {
      studioName: "Yoga Space",
      accountLink: "https://joga.yoga/account",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        studioName: parseOptionalString(record, "studioName"),
        accountLink: parseRequiredString(record, "accountLink"),
      };
    },
    component: (data) => <UserStudioConnectedEmail {...data} />,
  },
  organizer_invite: {
    label: "Zaproszenie do współorganizacji",
    sampleData: {
      eventTitle: "Weekendowy warsztat jogi",
      organizerName: "Yoga Space",
      eventLink: "https://joga.yoga/account/wydarzenia",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        eventTitle: parseOptionalString(record, "eventTitle"),
        organizerName: parseOptionalString(record, "organizerName"),
        eventLink: parseRequiredString(record, "eventLink"),
      };
    },
    component: (data) => <OrganizerInviteEmail {...data} />,
  },
  access_granted: {
    label: "Otrzymany dostęp",
    sampleData: {
      resourceName: "Yoga Space",
      roleLabel: "recepcja",
      grantedByName: "Anna Kowalska",
      panelLink: "https://joga.yoga/account/partner",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        resourceName: parseOptionalString(record, "resourceName"),
        roleLabel: parseRequiredString(record, "roleLabel"),
        grantedByName: parseOptionalString(record, "grantedByName"),
        panelLink: parseRequiredString(record, "panelLink"),
      };
    },
    component: (data) => <AccessGrantedEmail {...data} />,
  },
  studio_verification_admin: {
    label: "Studio do weryfikacji (admin)",
    sampleData: {
      draftId: "6f6a5146-c2f5-442d-8717-c8d20b4767c1",
      studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
      claimantEmail: "wlasciciel@studio.pl",
      draftKind: "generated",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        draftId: parseRequiredString(record, "draftId"),
        studioId: parseRequiredString(record, "studioId"),
        claimantEmail: parseRequiredString(record, "claimantEmail"),
        draftKind: parseRequiredString(record, "draftKind"),
      };
    },
    component: (data) => <StudioVerificationAdminEmail {...data} />,
  },
  schedule_change_single: {
    label: "Zmiana w grafiku (jeden termin)",
    sampleData: {
      classTitle: "Joga dla początkujących",
      studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
      studioName: "Święta Krowa Studio Jogi i Ruchu",
      studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
      studioUrl: "https://joga.yoga/studio/swieta-krowa",
      scheduleLink: "https://joga.yoga/account/bookings",
      color: "blue",
      changeType: "rescheduled",
      date: "2026-09-03T18:00:00Z",
      oldStartTime: "2026-09-03T17:00:00Z",
      newStartTime: "2026-09-03T18:00:00Z",
      endTime: "2026-09-03T19:15:00Z",
      instructorName: "Oleg",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        classTitle: parseOptionalString(record, "classTitle"),
        ...parseStudioRow(record),
        scheduleLink: parseOptionalString(record, "scheduleLink"),
        scheduleLinkLabel: parseOptionalString(record, "scheduleLinkLabel"),
        color: parseOptionalString(record, "color"),
        ...parseSessionChange(record),
      };
    },
    component: (data) => <ScheduleChangeSingleEmail {...data} />,
  },
  schedule_change_multi: {
    label: "Zmiany w grafiku (wiele terminów)",
    sampleData: {
      classTitle: "Joga dla początkujących",
      studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
      studioName: "Święta Krowa Studio Jogi i Ruchu",
      studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
      studioUrl: "https://joga.yoga/studio/swieta-krowa",
      scheduleLink: "https://joga.yoga/account/bookings",
      color: "blue",
      sessions: [
        {
          date: "2026-09-03T18:00:00Z",
          changeType: "rescheduled",
          oldStartTime: "2026-09-03T17:00:00Z",
          newStartTime: "2026-09-03T18:00:00Z",
          endTime: "2026-09-03T19:15:00Z",
          instructorName: "Oleg",
        },
        {
          date: "2026-09-10T17:00:00Z",
          changeType: "instructor_changed",
          endTime: "2026-09-10T18:15:00Z",
          instructorName: "Anna",
          previousInstructorName: "Oleg",
        },
        { date: "2026-09-17T17:00:00Z", changeType: "cancelled", endTime: "2026-09-17T18:15:00Z" },
      ],
    },
    validate: (input) => {
      const record = asRecord(input);
      const sessions = record.sessions;
      if (!Array.isArray(sessions) || sessions.length === 0) {
        throw new TemplateRenderError("Invalid payload", 400, [
          "sessions must be a non-empty array",
        ]);
      }
      return {
        classTitle: parseOptionalString(record, "classTitle"),
        ...parseStudioRow(record),
        scheduleLink: parseOptionalString(record, "scheduleLink"),
        scheduleLinkLabel: parseOptionalString(record, "scheduleLinkLabel"),
        color: parseOptionalString(record, "color"),
        sessions: sessions.map((session) => parseSessionChange(asRecord(session))),
      };
    },
    component: (data) => <ScheduleChangeMultiEmail {...data} />,
  },
  booking_confirmed: {
    label: "Potwierdzenie rezerwacji zajęć",
    sampleData: {
      classTitle: "Joga dla początkujących",
      color: "green",
      startTime: "2026-09-03T18:00:00Z",
      endTime: "2026-09-03T19:15:00Z",
      roomName: "Sala Lotos",
      instructorName: "Oleg Gorbatiuk",
      instructorId: "9b1f6c8e-2a44-4e0b-8a4b-6a2f0c1d7e10",
      instructorShortBio: "Joga jest częścią mojego życia od wielu lat",
      instructorUrl: "https://joga.yoga/instruktor/oleg",
      locationAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=%C5%81%C4%85kowa+3%2F5",
      fundingLabel: "Opłacone karnetem",
      freeCancellationDeadline: "2026-09-03T10:00:00Z",
      bookingUrl: "https://joga.yoga/account/bookings",
      studioId: "1f0a3c9d-2b44-4b0e-9a4b-6a2f0c1d7e88",
      studioName: "Święta Krowa Studio Jogi i Ruchu",
      studioAddress: "Łąkowa 3/5 klatka 14, 2p, 90-562 Łódź, Poland",
      studioUrl: "https://joga.yoga/studio/swieta-krowa",
    },
    validate: (input) => {
      const record = asRecord(input);
      return {
        ...parseStudioRow(record),
        classTitle: parseOptionalString(record, "classTitle"),
        color: parseOptionalString(record, "color"),
        startTime: parseRequiredString(record, "startTime"),
        endTime: parseOptionalString(record, "endTime"),
        roomName: parseOptionalString(record, "roomName"),
        instructorName: parseOptionalString(record, "instructorName"),
        instructorId: parseOptionalString(record, "instructorId"),
        instructorImageId: parseOptionalString(record, "instructorImageId"),
        instructorShortBio: parseOptionalString(record, "instructorShortBio"),
        instructorUrl: parseOptionalString(record, "instructorUrl"),
        locationAddress: parseOptionalString(record, "locationAddress"),
        mapsUrl: parseOptionalString(record, "mapsUrl"),
        fundingLabel: parseOptionalString(record, "fundingLabel"),
        freeCancellationDeadline: parseOptionalString(record, "freeCancellationDeadline"),
        bookingUrl: parseOptionalString(record, "bookingUrl"),
      };
    },
    component: (data) => <BookingConfirmedEmail {...data} />,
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
