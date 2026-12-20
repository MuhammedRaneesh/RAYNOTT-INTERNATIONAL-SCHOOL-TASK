import {
  normalizeEmail,
  parseIsoDateUtc,
} from "../../shared/validation/common.js";
import { CampusVisitModel } from "./campus-visits.schema.js";
import type {
  CreateCampusVisitInput,
  CreateCampusVisitResponseData,
} from "./campus-visits.types.js";

export async function createCampusVisit(
  input: CreateCampusVisitInput
): Promise<CreateCampusVisitResponseData> {
  const visit = await CampusVisitModel.create({
    parentName: input.parentName,
    email: input.email ? normalizeEmail(input.email) : undefined,
    mobile: input.mobile,
    visitDate: parseIsoDateUtc(input.visitDate),
    timeSlot: input.timeSlot,
    visitors: input.visitors,
    message: input.message,
    status: "requested",
  });

  // TODO: Send campus visit confirmation email when email service is added.
  return {
    requestedAt: visit.createdAt.toISOString(),
  };
}
