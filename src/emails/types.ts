export type TemplateName =
  | "user_verify_email"
  | "user_reset_password"
  | "crm_otp_code"
  | "contact_request_admin"
  | "event_contact_request"
  | "instructor_contact_request"
  | "instructor_contact_confirmation"
  | "account_deletion_admin"
  | "order_customer_confirmation"
  | "order_admin_notification"
  | "order_partner_notification"
  | "instructor_claim_existing"
  | "instructor_claim_signup"
  | "studio_claim_existing"
  | "studio_claim_signup";

export interface UserVerifyEmailData {
  confirmLink: string;
  isResend?: boolean;
}

export interface UserResetPasswordData {
  resetLink: string;
}

export interface CrmOtpCodeData {
  code: string;
  ttlMinutes: number;
}

export interface ContactRequestAdminData {
  requestId: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export interface EventContactRequestData {
  requestId: string;
  eventTitle: string;
  eventUrl: string;
  eventType: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export interface InstructorContactRequestData {
  requestId: string;
  instructorName: string;
  instructorUrl: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export interface InstructorContactConfirmationData {
  instructorName: string;
  instructorUrl: string;
  message: string;
  createdAt: string;
}

export interface AccountDeletionAdminData {
  requestId: string;
  email?: string | null;
  contactInfo?: string | null;
  message: string;
  createdAt: string;
}

export interface OrderCustomerConfirmationData {
  eventTitle: string;
  eventType: string;
  bookingId: string;
  customerName?: string | null;
  email: string;
  preferredContact?: string | null;
  customerNote?: string | null;
  createdAt: string;
}

export interface OrderAdminNotificationData {
  eventTitle: string;
  eventType: string;
  bookingId: string;
  customerName?: string | null;
  email: string;
  preferredContact?: string | null;
  customerNote?: string | null;
  createdAt: string;
}

export interface OrderPartnerNotificationData {
  eventTitle: string;
  eventType: string;
  bookingId: string;
  customerName?: string | null;
  email: string;
  preferredContact?: string | null;
  customerNote?: string | null;
  createdAt: string;
}

export interface InstructorClaimExistingData {
  instructorName: string;
  claimLink: string;
  eventTitle?: string | null;
}

export interface InstructorClaimSignupData {
  instructorName: string;
  loginLink: string;
  eventTitle?: string | null;
}

export interface StudioClaimExistingData {
  studioName: string;
  loginLink: string;
}

export interface StudioClaimSignupData {
  studioName: string;
  loginLink: string;
}

export interface TemplateDataByName {
  user_verify_email: UserVerifyEmailData;
  user_reset_password: UserResetPasswordData;
  crm_otp_code: CrmOtpCodeData;
  contact_request_admin: ContactRequestAdminData;
  event_contact_request: EventContactRequestData;
  instructor_contact_request: InstructorContactRequestData;
  instructor_contact_confirmation: InstructorContactConfirmationData;
  account_deletion_admin: AccountDeletionAdminData;
  order_customer_confirmation: OrderCustomerConfirmationData;
  order_admin_notification: OrderAdminNotificationData;
  order_partner_notification: OrderPartnerNotificationData;
  instructor_claim_existing: InstructorClaimExistingData;
  instructor_claim_signup: InstructorClaimSignupData;
  studio_claim_existing: StudioClaimExistingData;
  studio_claim_signup: StudioClaimSignupData;
}
