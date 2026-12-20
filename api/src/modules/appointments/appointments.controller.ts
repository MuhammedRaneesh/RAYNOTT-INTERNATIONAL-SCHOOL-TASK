import { getValidated } from "../../shared/middleware/validate.js";
import { catchAsync } from "../../utils/catchAsync.js";
import { createAppointment } from "./appointments.service.js";
import type { CreateAppointmentInput } from "./appointments.types.js";

export const submitAppointment = catchAsync(async (req, res) => {
  const { body } = getValidated<CreateAppointmentInput>(req);
  const data = await createAppointment(body);

  res.status(201).json({
    success: true,
    message: "Appointment request received.",
    data,
  });
});
