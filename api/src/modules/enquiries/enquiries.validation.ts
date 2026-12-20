import { z } from "zod";
import {
  optionalEmail,
  optionalTrimmedString,
  requiredPhone,
  requiredString,
} from "../../shared/validation/common.js";
import { CONTACT_METHODS, ENQUIRY_SOURCES } from "./enquiries.constants.js";

export const createEnquirySchema = z
  .object({
    parentName: requiredString("Parent / Guardian name", 100),
    email: optionalEmail(),
    mobile: requiredPhone("Mobile number"),
    studentName: requiredString("Student name", 100),
    interestedClass: requiredString("Interested class", 80),
    contactMethod: z.enum(CONTACT_METHODS).default("Phone Call"),
    message: optionalTrimmedString(1000, "Message"),
    source: z.enum(ENQUIRY_SOURCES).default("admissions"),
  })
  .strict();

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
