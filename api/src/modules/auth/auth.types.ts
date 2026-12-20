import type { Request } from "express";
import type { SafeUser, UserRole } from "../users/user.types.js";

export interface LoginInput {
  role: UserRole;
  identifier: string;
  password: string;
}

export interface AuthSessionResult {
  user: SafeUser;
  accessToken: string;
  refreshToken: string;
  csrfToken: string;
}

export interface RequestMeta {
  userAgent?: string;
  ipAddress?: string;
}

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    role: UserRole;
  };
}
