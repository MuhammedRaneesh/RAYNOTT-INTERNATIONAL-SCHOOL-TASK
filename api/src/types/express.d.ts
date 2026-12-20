import type { AuthSession, AuthUser } from "./auth.types.js";
import type { ValidatedData } from "./common.types.js";

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      session?: AuthSession;
      validated?: ValidatedData;
    }
  }
}

export {};
