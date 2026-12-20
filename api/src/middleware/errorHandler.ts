import type { ErrorRequestHandler } from "express";
import multer from "multer";
import { ZodError } from "zod";
import { formatZodErrors } from "../shared/middleware/validate.js";
import type { HttpError } from "../types/common.types.js";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly errors?: Record<string, string>;

  constructor(
    message: string,
    statusCode = 500,
    isOperational = true,
    errors?: Record<string, string>
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, this.constructor);
  }
}

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let statusCode = 500;
  let message = "Internal server error";
  let errors: Record<string, string> | undefined;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed.";
    errors = formatZodErrors(err);
  } else if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Validation failed.";
      errors = { [err.field || "file"]: "File exceeds 5 MB limit." };
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Unexpected file field.";
      if (err.field) {
        errors = { [err.field]: "Unexpected file field." };
      }
    } else {
      message = err.message || "File upload error.";
    }
  } else if (err && typeof err === "object") {
    const errorObj = err as HttpError;

    if (errorObj.type === "entity.parse.failed") {
      statusCode = 400;
      message = "Invalid JSON payload.";
    } else if (errorObj.type === "entity.too.large") {
      statusCode = 413;
      message = "Request payload is too large.";
    } else if (typeof errorObj.statusCode === "number") {
      statusCode = errorObj.statusCode;
      message = errorObj.message ?? message;
      errors = errorObj.errors;
    } else if (typeof errorObj.status === "number") {
      statusCode = errorObj.status;
      message = errorObj.message ?? message;
      errors = errorObj.errors;
    } else if (errorObj.name === "ValidationError") {
      statusCode = 400;
      message = errorObj.message ?? "Validation failed";
    } else if (errorObj.name === "CastError") {
      statusCode = 400;
      message = "Invalid identifier format";
    } else if (errorObj.code === 11000) {
      statusCode = 409;
      message = "A record with this value already exists";
    }
  }

  if (statusCode >= 500) {
    const errName = err instanceof Error ? err.name : "UnknownError";
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error(`[${req.method} ${req.originalUrl}] ${errName}: ${errMsg}`);
  }

  const body: {
    success: false;
    message: string;
    errors?: Record<string, string>;
  } = {
    success: false,
    message: statusCode >= 500 ? "Internal server error" : message,
  };

  if (errors && Object.keys(errors).length > 0) {
    body.errors = errors;
  }

  res.status(statusCode).json(body);
};
