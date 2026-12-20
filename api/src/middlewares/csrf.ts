import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import { CSRF_COOKIE_NAME } from "../utils/cookies.js";
import { AppError } from "./errorHandler.js";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

function isAllowedOrigin(originOrReferer: string): boolean {
  try {
    return new URL(originOrReferer).origin === new URL(env.frontendOrigin).origin;
  } catch {
    return false;
  }
}

export function verifyOrigin(req: Request, _res: Response, next: NextFunction): void {
  if (SAFE_METHODS.has(req.method)) {
    next();
    return;
  }

  const origin = req.get("origin");
  const referer = req.get("referer");

  if (origin && !isAllowedOrigin(origin)) {
    next(new AppError(403, "Cross-origin request blocked.", "INVALID_ORIGIN"));
    return;
  }
  if (!origin && referer && !isAllowedOrigin(referer)) {
    next(new AppError(403, "Cross-origin request blocked.", "INVALID_ORIGIN"));
    return;
  }

  next();
}

export function csrfProtection(req: Request, _res: Response, next: NextFunction): void {
  if (SAFE_METHODS.has(req.method)) {
    next();
    return;
  }

  const cookieToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
  const headerToken = req.get("x-csrf-token");

  if (!cookieToken || !headerToken) {
    next(
      new AppError(
        403,
        "Security token missing. Please reload the page and try again.",
        "CSRF_MISSING"
      )
    );
    return;
  }

  const cookieBuf = Buffer.from(cookieToken);
  const headerBuf = Buffer.from(headerToken);

  if (
    cookieBuf.length !== headerBuf.length ||
    !crypto.timingSafeEqual(cookieBuf, headerBuf)
  ) {
    next(
      new AppError(
        403,
        "Security token mismatch. Please reload the page and try again.",
        "CSRF_INVALID"
      )
    );
    return;
  }

  next();
}
