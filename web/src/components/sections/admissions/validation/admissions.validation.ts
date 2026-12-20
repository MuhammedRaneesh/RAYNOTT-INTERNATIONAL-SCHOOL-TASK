import { z } from "zod";

const phoneRegex = /^[+\d\s-]{8,15}$/;
const pinCodeRegex = /^\d{6}$/;

const optionalEmail = z
  .string()
  .trim()
  .refine(
    (val) => !val || z.email().safeParse(val).success,
    "Enter a valid email address."
  );

const optionalPhone = z
  .string()
  .trim()
  .refine(
    (val) => !val || phoneRegex.test(val),
    "Enter a valid contact number."
  );

export const admissionEnquirySchema = z.object({
  parentName: z.string().trim().min(1, "Parent / Guardian name is required."),
  email: optionalEmail,
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .regex(phoneRegex, "Enter a valid mobile number."),
  studentName: z.string().trim().min(1, "Student name is required."),
  interestedClass: z.string().min(1, "Select an interested class."),
  contactMethod: z.string().min(1, "Select a contact method."),
  message: z.string().trim(),
});

export type AdmissionEnquiryFormValues = z.infer<typeof admissionEnquirySchema>;

export const campusVisitSchema = z.object({
  parentName: z.string().trim().min(1, "Parent / Guardian name is required."),
  email: optionalEmail,
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .regex(phoneRegex, "Enter a valid mobile number."),
  visitDate: z.string().min(1, "Please select a preferred visit date."),
  timeSlot: z.string().min(1, "Please select a time slot."),
  visitors: z
    .string()
    .trim()
    .refine((val) => {
      const n = Number(val);
      return Number.isInteger(n) && n >= 1 && n <= 6;
    }, "Enter between 1 and 6 visitors."),
  message: z.string().trim(),
});

export type CampusVisitFormValues = z.infer<typeof campusVisitSchema>;

export const appointmentSchema = z.object({
  parentName: z.string().trim().min(1, "Parent name is required."),
  contactNumber: z
    .string()
    .trim()
    .min(1, "Contact number is required.")
    .regex(phoneRegex, "Enter a valid contact number."),
  email: optionalEmail,
  purpose: z.string().min(1, "Select an appointment purpose."),
  preferredDate: z.string().min(1, "Please select a preferred date."),
  preferredTime: z.string().trim(),
  message: z.string().trim(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const statusLookupSchema = z.object({
  referenceNumber: z
    .string()
    .trim()
    .min(1, "Application reference number is required."),
  contact: z
    .string()
    .trim()
    .min(1, "Enter your registered mobile number or email."),
});

export type StatusLookupFormValues = z.infer<typeof statusLookupSchema>;

export const admissionApplicationSchema = z.object({
  studentFullName: z.string().trim().min(1, "Student's full name is required."),
  dateOfBirth: z.string().min(1, "Date of birth is required."),
  gender: z.string().min(1, "Please select gender."),
  nationality: z.string().trim().min(1, "Nationality is required."),
  bloodGroup: z.string(),
  applyingClass: z.string().min(1, "Select a class."),
  academicYear: z.string().min(1),
  fatherName: z.string().trim().min(1, "Father's full name is required."),
  fatherOccupation: z.string().trim(),
  fatherMobile: z
    .string()
    .trim()
    .min(1, "Father's mobile number is required.")
    .regex(phoneRegex, "Enter a valid mobile number."),
  motherName: z.string().trim().min(1, "Mother's full name is required."),
  motherOccupation: z.string().trim(),
  motherMobile: z
    .string()
    .trim()
    .min(1, "Mother's mobile number is required.")
    .regex(phoneRegex, "Enter a valid mobile number."),
  guardianName: z.string().trim(),
  guardianRelationship: z.string().trim(),
  primaryPhone: z
    .string()
    .trim()
    .min(1, "Primary contact number is required.")
    .regex(phoneRegex, "Enter a valid primary contact number."),
  altPhone: optionalPhone,
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .pipe(z.email("Enter a valid email address.")),
  houseName: z.string().trim().min(1, "House / building name is required."),
  street: z.string().trim(),
  city: z.string().trim().min(1, "City is required."),
  district: z.string().trim(),
  state: z.string().trim().min(1, "State is required."),
  pinCode: z
    .string()
    .trim()
    .regex(pinCodeRegex, "Enter a valid 6-digit PIN code."),
  previousSchoolName: z.string().trim(),
  previousSchoolLocation: z.string().trim(),
  previousClass: z.string().trim(),
  previousBoard: z.string().trim(),
  lastAcademicYear: z.string().trim(),
  reasonForLeaving: z.string().trim(),
  declarationAccepted: z
    .boolean()
    .refine(
      (val) => val === true,
      "Please confirm the declaration before submitting."
    ),
});

export type AdmissionApplicationFormValues = z.infer<
  typeof admissionApplicationSchema
>;
