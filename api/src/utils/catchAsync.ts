import type { RequestHandler } from "express";
import type { AsyncHandler } from "../types/common.types.js";

export const catchAsync = (fn: AsyncHandler): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
