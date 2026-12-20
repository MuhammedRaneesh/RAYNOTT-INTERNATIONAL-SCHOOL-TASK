import { Router } from "express";
import { createRouteLimiters } from "../../shared/middleware/rateLimit.js";
import { validate } from "../../shared/middleware/validate.js";
import { submitEnquiry } from "./enquiries.controller.js";
import { createEnquirySchema } from "./enquiries.validation.js";

export function createEnquiriesRouter() {
  const router = Router();
  const { enquiryLimiter } = createRouteLimiters();

  router.post(
    "/",
    enquiryLimiter,
    validate({ body: createEnquirySchema }),
    submitEnquiry
  );

  return router;
}

export default createEnquiriesRouter();
