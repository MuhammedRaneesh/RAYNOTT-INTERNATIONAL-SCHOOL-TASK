import type { RequestHandler } from "express";
import type { UserRole } from "../types/auth.types.js";
import { AppError } from "./errorHandler.js";

export const authorizeRole = (...allowedRoles: UserRole[]): RequestHandler => {
  return (req, _res, next) => {
    if (!req.user) {
      next(new AppError("Unauthorized. Please sign in to continue.", 401));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        new AppError("Forbidden. You do not have permission to access this resource.", 403)
      );
      return;
    }

    next();
  };
};
