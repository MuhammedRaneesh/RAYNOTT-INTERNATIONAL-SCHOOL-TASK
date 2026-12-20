export const APPOINTMENT_PURPOSES = [
  "Academic Programmes Discussion",
  "Eligibility & Class Placement",
  "Fee Structure & Scholarships",
  "Campus Transport & Facilities",
  "Senior Secondary Stream Guidance",
  "General Admission Enquiry",
] as const;

export type AppointmentPurpose = (typeof APPOINTMENT_PURPOSES)[number];

export const APPOINTMENT_STATUSES = [
  "requested",
  "confirmed",
  "cancelled",
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];
