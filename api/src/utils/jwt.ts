import crypto from "node:crypto";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";
import type { UserRole } from "../modules/users/user.types.js";

export interface AccessTokenPayload {
  sub: string;
  role: UserRole;
  type: "access";
}

export interface RefreshTokenPayload {
  sub: string;
  role: UserRole;
  jti: string;
  type: "refresh";
}

export function parseDurationToMs(duration: string): number {
  const match = /^(\d+)\s*([smhd])$/i.exec(duration.trim());
  if (!match) {
    throw new Error(`Invalid duration format: "${duration}". Use e.g. 15m, 7d.`);
  }
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multiplier =
    unit === "s" ? 1000 : unit === "m" ? 60_000 : unit === "h" ? 3_600_000 : 86_400_000;
  return amount * multiplier;
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function signAccessToken(userId: string, role: UserRole): string {
  const payload: AccessTokenPayload = { sub: userId, role, type: "access" };
  return jwt.sign(payload, env.jwtAccessSecret, {
    expiresIn: env.jwtAccessExpiresIn as SignOptions["expiresIn"],
    algorithm: "HS256",
  });
}

export function signRefreshToken(
  userId: string,
  role: UserRole
): { token: string; jti: string; expiresAt: Date } {
  const jti = crypto.randomUUID();
  const payload: RefreshTokenPayload = { sub: userId, role, jti, type: "refresh" };
  const token = jwt.sign(payload, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions["expiresIn"],
    algorithm: "HS256",
  });
  const expiresAt = new Date(Date.now() + parseDurationToMs(env.jwtRefreshExpiresIn));
  return { token, jti, expiresAt };
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, env.jwtAccessSecret, {
    algorithms: ["HS256"],
  }) as AccessTokenPayload;
  if (decoded.type !== "access" || !decoded.sub || !decoded.role) {
    throw new Error("Invalid access token payload.");
  }
  return decoded;
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  const decoded = jwt.verify(token, env.jwtRefreshSecret, {
    algorithms: ["HS256"],
  }) as RefreshTokenPayload;
  if (decoded.type !== "refresh" || !decoded.sub || !decoded.role || !decoded.jti) {
    throw new Error("Invalid refresh token payload.");
  }
  return decoded;
}
