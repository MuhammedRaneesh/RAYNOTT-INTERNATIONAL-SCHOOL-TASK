export const CONTACT_METHODS = ["Phone Call", "Email", "WhatsApp"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const ENQUIRY_SOURCES = ["home", "admissions"] as const;
export type EnquirySource = (typeof ENQUIRY_SOURCES)[number];

export const ENQUIRY_STATUSES = ["new", "contacted", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
