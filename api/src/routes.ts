import { Router } from "express";
import { createAdmissionsRouter } from "./modules/admissions/admissions.routes.js";
import { createAppointmentsRouter } from "./modules/appointments/appointments.routes.js";
import { createCampusVisitsRouter } from "./modules/campus-visits/campus-visits.routes.js";
import { createEnquiriesRouter } from "./modules/enquiries/enquiries.routes.js";
import healthRoutes from "./modules/health/health.routes.js";

export function createApiRouter() {
  const router = Router();

  router.use("/health", healthRoutes);
  router.use("/admissions", createAdmissionsRouter());
  router.use("/enquiries", createEnquiriesRouter());
  router.use("/campus-visits", createCampusVisitsRouter());
  router.use("/appointments", createAppointmentsRouter());

  return router;
}

export default createApiRouter();
