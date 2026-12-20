import { fromNodeHeaders } from "better-auth/node";
import { getAuth } from "../lib/auth.js";
import type { AuthUser, UserRole } from "../types/auth.types.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "./errorHandler.js";

export const protect = catchAsync(async (req, _res, next) => {
  const sessionData = await getAuth().api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!sessionData || !sessionData.user || !sessionData.session) {
    throw new AppError("Unauthorized. Please sign in to continue.", 401);
  }

  req.user = {
    ...sessionData.user,
    role: sessionData.user.role as UserRole,
  } satisfies AuthUser;
  req.session = sessionData.session;

  next();
});
