import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { authenticate } from "../../middlewares/authenticate.js";
import { csrfProtection, verifyOrigin } from "../../middlewares/csrf.js";
import { validateRequest } from "../../middlewares/validateRequest.js";
import {
  issueCsrfController,
  loginController,
  logoutController,
  meController,
  refreshController,
} from "./auth.controller.js";
import { loginSchema } from "./auth.validation.js";

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many login attempts. Please wait a few minutes and try again.",
    },
  },
});

export const authRouter = Router();

authRouter.get("/csrf", issueCsrfController);

authRouter.post(
  "/login",
  verifyOrigin,
  loginRateLimiter,
  validateRequest(loginSchema),
  loginController
);

authRouter.get("/me", authenticate, meController);

authRouter.post("/refresh", verifyOrigin, csrfProtection, refreshController);

authRouter.post("/logout", verifyOrigin, csrfProtection, logoutController);
