import { z } from "zod";
import {
  ACADEMIC_YEAR_REGEX,
  getAgeInYears,
  isValidCalendarDate,
  optionalPhone,
  optionalTrimmedString,
  parseIsoDateUtc,
  PIN_CODE_REGEX,
  requiredEmail,
  requiredPhone,
  requiredString,
} from "../../shared/validation/common.js";
import {
  APPLICATION_CLASS_OPTIONS,
  BLOOD_GROUP_OPTIONS,
  GENDER_OPTIONS,
} from "./admissions.constants.js";

const optionalBloodGroup = z
  .string()
  .trim()
  .refine(
    (val) =>
      val.length === 0 ||
      (BLOOD_GROUP_OPTIONS as readonly string[]).includes(val),
    "Select a valid blood group."
  )
  .optional()
  .transform((val) =>
    val && val.length > 0
      ? (val as (typeof BLOOD_GROUP_OPTIONS)[number])
      : undefined
  );

export const applicationBodySchema = z
  .object({
    studentFullName: requiredString("Student's full name", 100),
    dateOfBirth: z
      .string({ message: "Date of birth is required." })
      .trim()
      .min(1, "Date of birth is required.")
      .refine(isValidCalendarDate, "Enter a valid date in YYYY-MM-DD format.")
      .refine(
        (val) => parseIsoDateUtc(val).getTime() <= Date.now(),
        "Date of birth cannot be in the future."
      )
      .refine((val) => {
        const age = getAgeInYears(val);
        return age >= 2 && age <= 20;
      }, "Student age must be between 2 and 20 years."),
    gender: z.enum(GENDER_OPTIONS, {
      message: "Please select gender.",
    }),
    nationality: requiredString("Nationality", 60),
    bloodGroup: optionalBloodGroup,
    applyingClass: z.enum(APPLICATION_CLASS_OPTIONS, {
      message: "Select a valid class.",
    }),
    academicYear: z
      .string({ message: "Academic year is required." })
      .trim()
      .regex(ACADEMIC_YEAR_REGEX, "Enter a valid academic year (e.g. 2027–28)."),
    fatherName: requiredString("Father's full name", 100),
    fatherOccupation: optionalTrimmedString(100, "Father's occupation"),
    fatherMobile: requiredPhone("Father's mobile number"),
    motherName: requiredString("Mother's full name", 100),
    motherOccupation: optionalTrimmedString(100, "Mother's occupation"),
    motherMobile: requiredPhone("Mother's mobile number"),
    guardianName: optionalTrimmedString(100, "Guardian name"),
    guardianRelationship: optionalTrimmedString(100, "Guardian relationship"),
    primaryPhone: requiredPhone("Primary contact number"),
    altPhone: optionalPhone(),
    email: requiredEmail(),
    houseName: requiredString("House / building name", 100),
    street: optionalTrimmedString(150, "Street"),
    city: requiredString("City", 80),
    district: optionalTrimmedString(80, "District"),
    state: requiredString("State", 80),
    pinCode: z
      .string({ message: "PIN code is required." })
      .trim()
      .regex(PIN_CODE_REGEX, "Enter a valid 6-digit PIN code."),
    previousSchoolName: optionalTrimmedString(100, "Previous school name"),
    previousSchoolLocation: optionalTrimmedString(
      100,
      "Previous school location"
    ),
    previousClass: optionalTrimmedString(100, "Previous class"),
    previousBoard: optionalTrimmedString(100, "Previous board"),
    lastAcademicYear: optionalTrimmedString(100, "Last academic year"),
    reasonForLeaving: optionalTrimmedString(500, "Reason for leaving"),
    declarationAccepted: z.literal(true, {
      message: "Please confirm the declaration before submitting.",
    }),
  })
  .strict();

export const statusLookupSchema = z
  .object({
    referenceNumber: requiredString("Application reference number", 40),
    contact: requiredString("Registered mobile number or email", 254),
  })
  .strict();

export type ApplicationBodyInput = z.infer<typeof applicationBodySchema>;
export type StatusLookupInput = z.infer<typeof statusLookupSchema>;
