import { Router } from "express";
import { parseMultipartData } from "../../shared/middleware/parseMultipartData.js";
import { createRouteLimiters } from "../../shared/middleware/rateLimit.js";
import { validate } from "../../shared/middleware/validate.js";
import {
  applyForAdmission,
  getApplicationStatus,
} from "./admissions.controller.js";
import {
  cleanupUploadsOnError,
  uploadApplicationFiles,
  validateApplicationFiles,
} from "./admissions.upload.js";
import {
  applicationBodySchema,
  statusLookupSchema,
} from "./admissions.validation.js";

export function createAdmissionsRouter() {
  const router = Router();
  const { applyLimiter, statusLimiter } = createRouteLimiters();

  router.post(
    "/apply",
    applyLimiter,
    uploadApplicationFiles,
    parseMultipartData("data"),
    validate({ body: applicationBodySchema }),
    validateApplicationFiles,
    applyForAdmission,
    cleanupUploadsOnError
  );

  router.post(
    "/status",
    statusLimiter,
    validate({ body: statusLookupSchema }),
    getApplicationStatus
  );

  return router;
}

export default createAdmissionsRouter();
