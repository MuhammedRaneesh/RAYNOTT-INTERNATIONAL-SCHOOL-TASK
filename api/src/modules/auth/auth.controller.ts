import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../middlewares/errorHandler.js";
import {
  clearAuthCookies,
  CSRF_COOKIE_NAME,
  csrfCookieOptions,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
} from "../../utils/cookies.js";
import { generateCsrfToken } from "../../utils/jwt.js";
import {
  getAuthenticatedUser,
  login,
  logoutSession,
  refreshSession,
} from "./auth.service.js";
import type { AuthenticatedRequest, LoginInput } from "./auth.types.js";

function extractMeta(req: Request) {
  return {
    userAgent: req.get("user-agent"),
    ipAddress: req.ip,
  };
}

export function issueCsrfController(req: Request, res: Response): void {
  const existing = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
  const csrfToken = existing && existing.length >= 32 ? existing : generateCsrfToken();
  res.cookie(CSRF_COOKIE_NAME, csrfToken, csrfCookieOptions());
  res.status(200).json({
    success: true,
    data: { csrfToken },
  });
}

export async function loginController(
  req: Request<Record<string, never>, unknown, LoginInput>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await login(req.body, extractMeta(req));
    setAuthCookies(res, result.accessToken, result.refreshToken, result.csrfToken);
    res.status(200).json({
      success: true,
      data: {
        user: result.user,
        csrfToken: result.csrfToken,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function meController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.auth) {
      throw new AppError(401, "Authentication required.", "UNAUTHENTICATED");
    }
    const user = await getAuthenticatedUser(req.auth.userId);
    const csrfToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
    res.status(200).json({
      success: true,
      data: {
        user,
        ...(csrfToken ? { csrfToken } : {}),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function refreshController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    if (!rawRefreshToken) {
      clearAuthCookies(res);
      throw new AppError(
        401,
        "Your session has expired. Please log in again.",
        "REFRESH_TOKEN_MISSING"
      );
    }

    const result = await refreshSession(rawRefreshToken, extractMeta(req));
    setAuthCookies(res, result.accessToken, result.refreshToken, result.csrfToken);
    res.status(200).json({
      success: true,
      data: {
        user: result.user,
        csrfToken: result.csrfToken,
      },
    });
  } catch (err) {
    clearAuthCookies(res);
    next(err);
  }
}

export async function logoutController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    await logoutSession(rawRefreshToken);
    clearAuthCookies(res);
    res.status(200).json({
      success: true,
      message: "You have been logged out.",
    });
  } catch (err) {
    clearAuthCookies(res);
    next(err);
  }
}
