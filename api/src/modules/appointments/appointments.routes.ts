import { Router } from "express";
import { createRouteLimiters } from "../../shared/middleware/rateLimit.js";
import { validate } from "../../shared/middleware/validate.js";
import { submitAppointment } from "./appointments.controller.js";
import { createAppointmentSchema } from "./appointments.validation.js";

export function createAppointmentsRouter() {
  const router = Router();
  const { appointmentLimiter } = createRouteLimiters();

  router.post(
    "/",
    appointmentLimiter,
    validate({ body: createAppointmentSchema }),
    submitAppointment
  );

  return router;
}

export default createAppointmentsRouter();
