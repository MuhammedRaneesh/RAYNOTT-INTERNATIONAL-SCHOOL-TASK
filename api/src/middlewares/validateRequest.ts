import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";
import { AppError } from "./errorHandler.js";

export function validateRequest(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.filter((p) => p !== "body").join(".") || "request",
        message: issue.message,
      }));
      next(
        new AppError(
          400,
          details[0]?.message ?? "Please check your input and try again.",
          "VALIDATION_ERROR",
          details
        )
      );
      return;
    }

    const parsed = result.data as {
      body?: Request["body"];
      query?: Request["query"];
      params?: Request["params"];
    };
    if (parsed.body !== undefined) {
      req.body = parsed.body;
    }
    next();
  };
}
