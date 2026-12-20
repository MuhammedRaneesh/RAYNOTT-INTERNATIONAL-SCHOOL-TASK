import bcrypt from "bcryptjs";
import { AppError } from "../../middlewares/errorHandler.js";
import {
  generateCsrfToken,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.js";
import { verifyPassword } from "../../utils/password.js";
import { normalizeMobile, toSafeUser, User, type UserDocument } from "../users/user.model.js";
import type { SafeUser, UserRole } from "../users/user.types.js";
import { RefreshSession } from "./refreshSession.model.js";
import type { AuthSessionResult, LoginInput, RequestMeta } from "./auth.types.js";

// Precomputed dummy bcrypt hash to equalize timing when a user is not found
const DUMMY_BCRYPT_HASH =
  "$2b$12$C6UzMDM.H6dfI/f/IKxGhu6/Z6aZ6jG4j0p5h8T0eQ0cF6vF0rB7u";

function invalidCredentialsMessage(role: UserRole): string {
  switch (role) {
    case "parent":
      return "The mobile number or password is incorrect. Check and try again.";
    case "student":
      return "The admission number or password is incorrect. Check and try again.";
    case "staff":
      return "The staff ID or password is incorrect. Check and try again.";
  }
}

async function findUserByRoleAndIdentifier(
  role: UserRole,
  rawIdentifier: string
): Promise<UserDocument | null> {
  const identifier = rawIdentifier.trim();

  if (role === "parent") {
    const looksLikeEmail = identifier.includes("@");
    const query = looksLikeEmail
      ? { role: "parent", email: identifier.toLowerCase() }
      : { role: "parent", mobile: normalizeMobile(identifier) };
    return (await User.findOne(query).select("+password")) as UserDocument | null;
  }

  if (role === "student") {
    return (await User.findOne({
      role: "student",
      admissionNumber: identifier.toUpperCase(),
    }).select("+password")) as UserDocument | null;
  }

  return (await User.findOne({
    role: "staff",
    staffId: identifier.toUpperCase(),
  }).select("+password")) as UserDocument | null;
}

export async function login(
  input: LoginInput,
  meta: RequestMeta
): Promise<AuthSessionResult> {
  const user = await findUserByRoleAndIdentifier(input.role, input.identifier);

  if (!user || !user.isActive) {
    await bcrypt.compare(input.password, DUMMY_BCRYPT_HASH);
    throw new AppError(
      401,
      invalidCredentialsMessage(input.role),
      "INVALID_CREDENTIALS"
    );
  }

  const passwordValid = await verifyPassword(input.password, user.password);
  if (!passwordValid) {
    throw new AppError(
      401,
      invalidCredentialsMessage(input.role),
      "INVALID_CREDENTIALS"
    );
  }

  const userId = user._id.toString();
  const accessToken = signAccessToken(userId, user.role);
  const { token: refreshToken, jti, expiresAt } = signRefreshToken(userId, user.role);
  const csrfToken = generateCsrfToken();

  await RefreshSession.create({
    userId: user._id,
    tokenHash: hashToken(refreshToken),
    jti,
    expiresAt,
    revokedAt: null,
    replacedByHash: null,
    userAgent: meta.userAgent?.slice(0, 300),
    ipAddress: meta.ipAddress?.slice(0, 100),
  });

  return {
    user: toSafeUser(user),
    accessToken,
    refreshToken,
    csrfToken,
  };
}

export async function getAuthenticatedUser(userId: string): Promise<SafeUser> {
  const user = (await User.findById(userId)) as UserDocument | null;
  if (!user || !user.isActive) {
    throw new AppError(
      401,
      "Your session is no longer valid. Please log in again.",
      "UNAUTHENTICATED"
    );
  }
  return toSafeUser(user);
}

export async function refreshSession(
  rawRefreshToken: string,
  meta: RequestMeta
): Promise<AuthSessionResult> {
  let payload;
  try {
    payload = verifyRefreshToken(rawRefreshToken);
  } catch {
    throw new AppError(
      401,
      "Your session has expired. Please log in again.",
      "INVALID_REFRESH_TOKEN"
    );
  }

  const incomingHash = hashToken(rawRefreshToken);
  const existingSession = await RefreshSession.findOne({ tokenHash: incomingHash });

  if (!existingSession) {
    throw new AppError(
      401,
      "Your session is no longer valid. Please log in again.",
      "REFRESH_SESSION_NOT_FOUND"
    );
  }

  // Reuse detection: revoked token presented again invalidates all sessions for user
  if (existingSession.revokedAt) {
    await RefreshSession.updateMany(
      { userId: existingSession.userId, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );
    throw new AppError(
      401,
      "Session has been revoked for security reasons. Please log in again.",
      "REFRESH_TOKEN_REUSED"
    );
  }

  if (existingSession.expiresAt.getTime() <= Date.now()) {
    existingSession.revokedAt = new Date();
    await existingSession.save();
    throw new AppError(
      401,
      "Your session has expired. Please log in again.",
      "REFRESH_TOKEN_EXPIRED"
    );
  }

  const user = (await User.findById(payload.sub)) as UserDocument | null;
  if (!user || !user.isActive || user.role !== payload.role) {
    existingSession.revokedAt = new Date();
    await existingSession.save();
    throw new AppError(
      401,
      "Your account is unavailable. Please contact the school office.",
      "ACCOUNT_INACTIVE"
    );
  }

  const userId = user._id.toString();
  const newAccessToken = signAccessToken(userId, user.role);
  const { token: newRefreshToken, jti, expiresAt } = signRefreshToken(userId, user.role);
  const newRefreshHash = hashToken(newRefreshToken);
  const csrfToken = generateCsrfToken();

  // Atomically revoke old session and store rotated session
  existingSession.revokedAt = new Date();
  existingSession.replacedByHash = newRefreshHash;
  await existingSession.save();

  await RefreshSession.create({
    userId: user._id,
    tokenHash: newRefreshHash,
    jti,
    expiresAt,
    revokedAt: null,
    replacedByHash: null,
    userAgent: meta.userAgent?.slice(0, 300),
    ipAddress: meta.ipAddress?.slice(0, 100),
  });

  return {
    user: toSafeUser(user),
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    csrfToken,
  };
}

export async function logoutSession(rawRefreshToken?: string): Promise<void> {
  if (!rawRefreshToken) return;
  const tokenHash = hashToken(rawRefreshToken);
  await RefreshSession.updateOne(
    { tokenHash, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
}
