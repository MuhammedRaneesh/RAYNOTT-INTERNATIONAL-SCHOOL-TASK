import type { NextFunction, Request, Response } from "express";

export type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<unknown>;

export interface HttpError extends Error {
  statusCode?: number;
  status?: number;
  code?: number | string;
  type?: string;
  field?: string;
  errors?: Record<string, string>;
}

export interface ValidatedData {
  body?: unknown;
  params?: unknown;
  query?: unknown;
}
