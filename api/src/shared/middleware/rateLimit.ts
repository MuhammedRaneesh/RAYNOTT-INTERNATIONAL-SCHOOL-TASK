import type { RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import { getRateLimitConfig } from "../../config/env.js";

function createLimiter(windowMs: number, max: number, message: string): RequestHandler {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        message,
      });
    },
  });
}

export const createRouteLimiters = () => {
  const cfg = getRateLimitConfig();
  return {
    applyLimiter: createLimiter(
      cfg.apply.windowMs,
      cfg.apply.max,
      "Too many admission applications submitted from this IP. Please try again later."
    ),
    enquiryLimiter: createLimiter(
      cfg.enquiry.windowMs,
      cfg.enquiry.max,
      "Too many enquiries submitted from this IP. Please try again later."
    ),
    campusVisitLimiter: createLimiter(
      cfg.campusVisit.windowMs,
      cfg.campusVisit.max,
      "Too many campus visit requests submitted from this IP. Please try again later."
    ),
    appointmentLimiter: createLimiter(
      cfg.appointment.windowMs,
      cfg.appointment.max,
      "Too many appointment requests submitted from this IP. Please try again later."
    ),
    statusLimiter: createLimiter(
      cfg.status.windowMs,
      cfg.status.max,
      "Too many status checks from this IP. Please try again later."
    ),
  };
};
