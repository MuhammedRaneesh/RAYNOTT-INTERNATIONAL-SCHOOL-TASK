import type { RequestHandler } from "express";
import { AppError } from "../../middleware/errorHandler.js";

export const parseMultipartData = (fieldName = "data"): RequestHandler => {
  return (req, _res, next) => {
    const raw = (req.body as Record<string, unknown> | undefined)?.[fieldName];

    if (typeof raw !== "string" || raw.trim().length === 0) {
      next(
        new AppError("Validation failed.", 400, true, {
          [fieldName]: `Missing required "${fieldName}" field.`,
        })
      );
      return;
    }

    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        next(
          new AppError("Validation failed.", 400, true, {
            [fieldName]: `Field "${fieldName}" must be a valid JSON object.`,
          })
        );
        return;
      }

      const payload = { ...(parsed as Record<string, unknown>) };
      // Frontend payload type may include `documents` metadata — ignore it safely.
      delete payload.documents;
      req.body = payload;
      next();
    } catch {
      next(
        new AppError("Validation failed.", 400, true, {
          [fieldName]: `Field "${fieldName}" contains invalid JSON.`,
        })
      );
    }
  };
};
