import { Router } from "express";
import { createRouteLimiters } from "../../shared/middleware/rateLimit.js";
import { validate } from "../../shared/middleware/validate.js";
import { submitCampusVisit } from "./campus-visits.controller.js";
import { createCampusVisitSchema } from "./campus-visits.validation.js";

export function createCampusVisitsRouter() {
  const router = Router();
  const { campusVisitLimiter } = createRouteLimiters();

  router.post(
    "/",
    campusVisitLimiter,
    validate({ body: createCampusVisitSchema }),
    submitCampusVisit
  );

  return router;
}

export default createCampusVisitsRouter();
