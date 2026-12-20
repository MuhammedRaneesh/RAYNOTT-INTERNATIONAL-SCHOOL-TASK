import { z } from "zod";
import {
  futureOrTodayDateSchema,
  optionalEmail,
  optionalTrimmedString,
  requiredPhone,
  requiredString,
  TIME_HHMM_REGEX,
} from "../../shared/validation/common.js";
import { APPOINTMENT_PURPOSES } from "./appointments.constants.js";

const optionalTimeHHmm = z
  .string()
  .trim()
  .refine(
    (val) => val.length === 0 || TIME_HHMM_REGEX.test(val),
    "Enter a valid time in HH:mm format."
  )
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined));

export const createAppointmentSchema = z
  .object({
    parentName: requiredString("Parent name", 100),
    contactNumber: requiredPhone("Contact number"),
    email: optionalEmail(),
    purpose: z.enum(APPOINTMENT_PURPOSES, {
      message: "Select a valid appointment purpose.",
    }),
    preferredDate: futureOrTodayDateSchema("Preferred date", 120),
    preferredTime: optionalTimeHHmm,
    message: optionalTrimmedString(1000, "Message"),
  })
  .strict();

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
