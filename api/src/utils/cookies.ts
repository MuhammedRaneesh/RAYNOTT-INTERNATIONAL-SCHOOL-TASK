import type { CookieOptions, Response } from "express";
import { env } from "../config/env.js";
import { parseDurationToMs } from "./jwt.js";

export const ACCESS_COOKIE_NAME = "ris_access_token";
export const REFRESH_COOKIE_NAME = "ris_refresh_token";
export const CSRF_COOKIE_NAME = "ris_csrf_token";

function baseCookieOptions(): CookieOptions {
  return {
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    ...(env.cookieDomain ? { domain: env.cookieDomain } : {}),
  };
}

export function accessCookieOptions(): CookieOptions {
  return {
    ...baseCookieOptions(),
    httpOnly: true,
    path: "/",
    maxAge: parseDurationToMs(env.jwtAccessExpiresIn),
  };
}

export function refreshCookieOptions(): CookieOptions {
  return {
    ...baseCookieOptions(),
    httpOnly: true,
    path: "/api/auth",
    maxAge: parseDurationToMs(env.jwtRefreshExpiresIn),
  };
}

export function csrfCookieOptions(): CookieOptions {
  return {
    ...baseCookieOptions(),
    httpOnly: false,
    path: "/",
    maxAge: parseDurationToMs(env.jwtRefreshExpiresIn),
  };
}

export function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string,
  csrfToken: string
): void {
  res.cookie(ACCESS_COOKIE_NAME, accessToken, accessCookieOptions());
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions());
  res.cookie(CSRF_COOKIE_NAME, csrfToken, csrfCookieOptions());
}

export function clearAuthCookies(res: Response): void {
  const accessClear = accessCookieOptions();
  delete accessClear.maxAge;
  res.clearCookie(ACCESS_COOKIE_NAME, accessClear);

  const refreshClear = refreshCookieOptions();
  delete refreshClear.maxAge;
  res.clearCookie(REFRESH_COOKIE_NAME, refreshClear);

  const csrfClear = csrfCookieOptions();
  delete csrfClear.maxAge;
  res.clearCookie(CSRF_COOKIE_NAME, csrfClear);
}
