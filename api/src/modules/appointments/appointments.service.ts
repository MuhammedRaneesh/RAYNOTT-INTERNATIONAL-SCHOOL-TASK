import {
  normalizeEmail,
  parseIsoDateUtc,
} from "../../shared/validation/common.js";
import { AppointmentModel } from "./appointments.schema.js";
import type {
  CreateAppointmentInput,
  CreateAppointmentResponseData,
} from "./appointments.types.js";

export async function createAppointment(
  input: CreateAppointmentInput
): Promise<CreateAppointmentResponseData> {
  const appointment = await AppointmentModel.create({
    parentName: input.parentName,
    contactNumber: input.contactNumber,
    email: input.email ? normalizeEmail(input.email) : undefined,
    purpose: input.purpose,
    preferredDate: parseIsoDateUtc(input.preferredDate),
    preferredTime: input.preferredTime,
    message: input.message,
    status: "requested",
  });

  // TODO: Send appointment request notification when email service is added.
  return {
    requestedAt: appointment.createdAt.toISOString(),
  };
}
