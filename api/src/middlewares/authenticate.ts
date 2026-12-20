import type { NextFunction, Response } from "express";
import { ACCESS_COOKIE_NAME } from "../utils/cookies.js";
import { verifyAccessToken } from "../utils/jwt.js";
import type { AuthenticatedRequest } from "../modules/auth/auth.types.js";
import { AppError } from "./errorHandler.js";

export function authenticate(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[ACCESS_COOKIE_NAME] as string | undefined;

  if (!token) {
    next(
      new AppError(
        401,
        "Authentication required. Please log in to continue.",
        "UNAUTHENTICATED"
      )
    );
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    req.auth = {
      userId: payload.sub,
      role: payload.role,
    };
    next();
  } catch {
    next(
      new AppError(
        401,
        "Your session has expired. Please refresh or log in again.",
        "TOKEN_EXPIRED"
      )
    );
  }
}
