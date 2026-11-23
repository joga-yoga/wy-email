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
  | "instructor_claim_create_profile"
  | "instructor_roster_invite"
  | "studio_roster_request"
  | "instructor_claim_signup"
  | "studio_claim_existing"
  | "studio_claim_signup"
  | "user_invite"
  | "user_studio_connected"
  | "organizer_invite"
  | "access_granted"
  | "studio_verification_admin"
  | "schedule_change_single"
  | "schedule_change_multi"
  | "booking_confirmed";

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
  // Optional since the `contact_requests` table was dropped: the platform contact form
  // persists nothing, so there is no id to quote.
  requestId?: string | null;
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

/** WY-63 variant 3: an account with no instructor profile yet. */
export interface InstructorClaimCreateProfileData {
  instructorName: string;
  loginLink: string;
  eventTitle?: string | null;
}

/** WY-63 variant 2: an established instructor invited onto a studio's team. */
export interface InstructorRosterInviteData {
  studioName: string;
  instructorName?: string | null;
  inboxLink: string;
}

/** WY-64 case 3: an instructor asks to join a studio, addressed to the studio. */
export interface StudioRosterRequestData {
  studioName: string;
  instructorName: string;
  instructorSlug?: string | null;
  inboxLink: string;
}

export interface InstructorClaimSignupData {
  instructorName: string;
  loginLink: string;
  eventTitle?: string | null;
}

export interface StudioClaimExistingData {
  studioName: string;
  loginLink: string;
  invitedByInstructorName?: string | null;
}

export interface StudioClaimSignupData {
  studioName: string;
  loginLink: string;
  invitedByInstructorName?: string | null;
}

export interface UserInviteData {
  studioName?: string | null;
  loginLink: string;
}

export interface UserStudioConnectedData {
  studioName?: string | null;
  accountLink: string;
}

export interface OrganizerInviteData {
  eventTitle?: string | null;
  organizerName?: string | null;
  eventLink: string;
}

export interface AccessGrantedData {
  resourceName?: string | null;
  roleLabel: string;
  grantedByName?: string | null;
  panelLink: string;
}

export interface StudioVerificationAdminData {
  draftId: string;
  studioId: string;
  claimantEmail: string;
  draftKind: string;
}

export interface ScheduleChangeSessionData {
  date?: string | null;
  changeType: string;
  oldStartTime?: string | null;
  newStartTime?: string | null;
  endTime?: string | null;
  instructorName?: string | null;
  instructorId?: string | null;
  instructorImageId?: string | null;
  previousInstructorName?: string | null;
}

export interface StudioRowFields {
  studioId?: string | null;
  studioName?: string | null;
  studioAddress?: string | null;
  studioImageId?: string | null;
  studioUrl?: string | null;
}

export interface ScheduleChangeSingleData extends ScheduleChangeSessionData, StudioRowFields {
  classTitle?: string | null;
  scheduleLink?: string | null;
  scheduleLinkLabel?: string | null;
  /** One of the seven class hues; anything else falls back to grey. */
  color?: string | null;
}

export interface ScheduleChangeMultiData extends StudioRowFields {
  classTitle?: string | null;
  scheduleLink?: string | null;
  scheduleLinkLabel?: string | null;
  color?: string | null;
  sessions: ScheduleChangeSessionData[];
}

export interface BookingConfirmedData extends StudioRowFields {
  classTitle?: string | null;
  color?: string | null;
  startTime: string;
  endTime?: string | null;
  roomName?: string | null;
  instructorName?: string | null;
  instructorId?: string | null;
  instructorImageId?: string | null;
  instructorShortBio?: string | null;
  instructorUrl?: string | null;
  locationAddress?: string | null;
  /** Prebuilt Google Maps URL; the backend composes it from address/place id/coords. */
  mapsUrl?: string | null;
  fundingLabel?: string | null;
  freeCancellationDeadline?: string | null;
  bookingUrl?: string | null;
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
  instructor_claim_create_profile: InstructorClaimCreateProfileData;
  instructor_roster_invite: InstructorRosterInviteData;
  studio_roster_request: StudioRosterRequestData;
  studio_claim_existing: StudioClaimExistingData;
  studio_claim_signup: StudioClaimSignupData;
  user_invite: UserInviteData;
  user_studio_connected: UserStudioConnectedData;
  organizer_invite: OrganizerInviteData;
  access_granted: AccessGrantedData;
  studio_verification_admin: StudioVerificationAdminData;
  schedule_change_single: ScheduleChangeSingleData;
  schedule_change_multi: ScheduleChangeMultiData;
  booking_confirmed: BookingConfirmedData;
}
