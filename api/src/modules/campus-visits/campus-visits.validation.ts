import { z } from "zod";
import {
  futureOrTodayDateSchema,
  optionalEmail,
  optionalTrimmedString,
  requiredPhone,
  requiredString,
} from "../../shared/validation/common.js";
import { VISIT_TIME_SLOTS } from "./campus-visits.constants.js";

export const createCampusVisitSchema = z
  .object({
    parentName: requiredString("Parent / Guardian name", 100),
    email: optionalEmail(),
    mobile: requiredPhone("Mobile number"),
    visitDate: futureOrTodayDateSchema("Preferred visit date", 120),
    timeSlot: z.enum(VISIT_TIME_SLOTS, {
      message: "Select a valid time slot.",
    }),
    visitors: z.coerce
      .number({ message: "Enter between 1 and 6 visitors." })
      .int("Enter a whole number of visitors.")
      .min(1, "Enter between 1 and 6 visitors.")
      .max(6, "Enter between 1 and 6 visitors."),
    message: optionalTrimmedString(1000, "Message"),
  })
  .strict();

export type CreateCampusVisitInput = z.infer<typeof createCampusVisitSchema>;
