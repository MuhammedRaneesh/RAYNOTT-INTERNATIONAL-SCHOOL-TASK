export const APPLICATION_CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
] as const;

export const GENDER_OPTIONS = [
  "Female",
  "Male",
  "Prefer not to say",
] as const;

export const BLOOD_GROUP_OPTIONS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
] as const;

export const REQUIRED_DOCUMENT_FIELDS = [
  "studentPhoto",
  "birthCertificate",
  "parentIdProof",
  "addressProof",
] as const;

export const OPTIONAL_DOCUMENT_FIELDS = [
  "transferCertificate",
  "academicRecords",
] as const;

export const ALL_DOCUMENT_FIELDS = [
  ...REQUIRED_DOCUMENT_FIELDS,
  ...OPTIONAL_DOCUMENT_FIELDS,
] as const;

export type DocumentFieldKey = (typeof ALL_DOCUMENT_FIELDS)[number];

export const UPLOAD_LIMITS = {
  maxFiles: 6,
  maxFileSizeBytes: 5 * 1024 * 1024,
  maxFields: 1,
  maxFieldSizeBytes: 200 * 1024,
  staleTempMaxAgeMs: 60 * 60 * 1000,
} as const;

export const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
] as const;

export type AllowedMimeType = (typeof ALLOWED_MIME_TYPES)[number];

export const MIME_TO_EXTENSION: Record<AllowedMimeType, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "application/pdf": ".pdf",
};

export const FILE_VALIDATION_MESSAGES = {
  required: "Please upload this required document.",
  invalidType: "Only JPG, PNG, or PDF files are accepted.",
  tooLarge: "File exceeds 5 MB limit.",
  unexpectedField: "Unexpected file field.",
} as const;

export const APPLICATION_STATUS_STATES = [
  {
    key: "submitted",
    label: "Application Submitted",
    nextSteps:
      "Your application has been received and queued for initial verification.",
  },
  {
    key: "under-review",
    label: "Under Review",
    nextSteps:
      "The admissions committee is reviewing your student details and records.",
  },
  {
    key: "documents-required",
    label: "Documents Required",
    nextSteps:
      "Please upload or share the missing verification documents requested by the office.",
  },
  {
    key: "interaction-scheduled",
    label: "Interaction Scheduled",
    nextSteps:
      "Check your registered email/SMS for the date and time of the student interaction.",
  },
  {
    key: "approved",
    label: "Approved",
    nextSteps:
      "Complete admission formalities and fee payment to confirm the seat.",
  },
  {
    key: "waitlisted",
    label: "Waitlisted",
    nextSteps:
      "The application is on the waitlist; the office will notify you if a seat opens.",
  },
  {
    key: "not-selected",
    label: "Not Selected",
    nextSteps:
      "Thank you for applying. Contact the admissions office for future cycles.",
  },
] as const;

export type ApplicationStatusKey =
  (typeof APPLICATION_STATUS_STATES)[number]["key"];

export const STATUS_NEXT_STEPS: Record<ApplicationStatusKey, string> =
  Object.fromEntries(
    APPLICATION_STATUS_STATES.map((state) => [state.key, state.nextSteps])
  ) as Record<ApplicationStatusKey, string>;

export const STATUS_NOT_FOUND_MESSAGE =
  "No application matches these details. Check your reference number and contact, then try again.";

export const DUPLICATE_APPLICATION_MESSAGE =
  "An application for this student has already been submitted. Use Admission Status Tracking with your reference number.";
