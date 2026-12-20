import type { Request, RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import { AppError } from "../../middleware/errorHandler.js";
import type { ValidatedData } from "../../types/common.types.js";

export interface ValidationSchemas {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}

export function formatZodErrors(error: ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "root";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export function getValidated<TBody = unknown, TParams = unknown, TQuery = unknown>(
  req: Request
): { body: TBody; params: TParams; query: TQuery } {
  const validated = (req.validated ?? {}) as ValidatedData;
  return {
    body: validated.body as TBody,
    params: validated.params as TParams,
    query: validated.query as TQuery,
  };
}

export const validate = (schemas: ValidationSchemas): RequestHandler => {
  return (req, _res, next) => {
    const result: ValidatedData = { ...(req.validated ?? {}) };
    const collectedErrors: Record<string, string> = {};

    if (schemas.body) {
      const parsed = schemas.body.safeParse(req.body);
      if (!parsed.success) {
        Object.assign(collectedErrors, formatZodErrors(parsed.error));
      } else {
        result.body = parsed.data;
      }
    }

    if (schemas.params) {
      const parsed = schemas.params.safeParse(req.params);
      if (!parsed.success) {
        Object.assign(collectedErrors, formatZodErrors(parsed.error));
      } else {
        result.params = parsed.data;
      }
    }

    if (schemas.query) {
      const parsed = schemas.query.safeParse(req.query);
      if (!parsed.success) {
        Object.assign(collectedErrors, formatZodErrors(parsed.error));
      } else {
        result.query = parsed.data;
      }
    }

    if (Object.keys(collectedErrors).length > 0) {
      next(new AppError("Validation failed.", 400, true, collectedErrors));
      return;
    }

    req.validated = result;
    next();
  };
};
