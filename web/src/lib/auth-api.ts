export type UserRole = "parent" | "student" | "staff";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  mobile?: string;
  admissionNumber?: string;
  staffId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type AuthErrorKind =
  | "invalid_credentials"
  | "validation"
  | "network"
  | "server"
  | "unauthenticated"
  | "rate_limited"
  | "csrf";

export class AuthApiError extends Error {
  public readonly kind: AuthErrorKind;
  public readonly statusCode?: number;
  public readonly code?: string;

  constructor(
    kind: AuthErrorKind,
    message: string,
    statusCode?: number,
    code?: string
  ) {
    super(message);
    this.name = "AuthApiError";
    this.kind = kind;
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface ApiSuccess<T> {
  success: true;
  data?: T;
  message?: string;
}

interface ApiFailure {
  success: false;
  error?: {
    code?: string;
    message?: string;
  };
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/$/, "");

// Keep CSRF token in memory only (never localStorage or sessionStorage)
let inMemoryCsrfToken: string | null = null;

function mapErrorKind(status: number, code?: string): AuthErrorKind {
  if (code === "INVALID_CREDENTIALS") return "invalid_credentials";
  if (code === "VALIDATION_ERROR") return "validation";
  if (code === "RATE_LIMITED" || status === 429) return "rate_limited";
  if (code === "CSRF_MISSING" || code === "CSRF_INVALID" || status === 403) {
    return "csrf";
  }
  if (status === 401) return "unauthenticated";
  if (status >= 500) return "server";
  return "server";
}

async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  includeCsrf = false
): Promise<ApiSuccess<T>> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (includeCsrf && inMemoryCsrfToken) {
    headers.set("X-CSRF-Token", inMemoryCsrfToken);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
      credentials: "include",
    });
  } catch {
    throw new AuthApiError(
      "network",
      "Unable to reach the school server. Check your connection and try again."
    );
  }

  let payload: ApiSuccess<T> | ApiFailure | null = null;
  try {
    payload = (await response.json()) as ApiSuccess<T> | ApiFailure;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || payload.success === false) {
    const code = payload && !payload.success ? payload.error?.code : undefined;
    const message =
      payload && !payload.success && payload.error?.message
        ? payload.error.message
        : response.status >= 500
          ? "Something went wrong on our side. Please try again later."
          : "Unable to complete your request. Please try again.";
    throw new AuthApiError(mapErrorKind(response.status, code), message, response.status, code);
  }

  return payload;
}

export async function ensureCsrfToken(): Promise<string> {
  if (inMemoryCsrfToken) return inMemoryCsrfToken;
  const res = await apiFetch<{ csrfToken: string }>("/api/auth/csrf", {
    method: "GET",
  });
  const token = res.data?.csrfToken;
  if (token) {
    inMemoryCsrfToken = token;
    return token;
  }
  throw new AuthApiError("csrf", "Could not initialize a secure session.");
}

export async function loginRequest(params: {
  role: UserRole;
  identifier: string;
  password: string;
}): Promise<AuthUser> {
  const res = await apiFetch<{ user: AuthUser; csrfToken?: string }>(
    "/api/auth/login",
    {
      method: "POST",
      body: JSON.stringify(params),
    }
  );
  if (res.data?.csrfToken) {
    inMemoryCsrfToken = res.data.csrfToken;
  }
  if (!res.data?.user) {
    throw new AuthApiError("server", "Unexpected response from server.");
  }
  return res.data.user;
}

export async function fetchMe(): Promise<AuthUser> {
  const res = await apiFetch<{ user: AuthUser; csrfToken?: string }>(
    "/api/auth/me",
    { method: "GET" }
  );
  if (res.data?.csrfToken) {
    inMemoryCsrfToken = res.data.csrfToken;
  }
  if (!res.data?.user) {
    throw new AuthApiError("server", "Unexpected response from server.");
  }
  return res.data.user;
}

export async function refreshSession(): Promise<AuthUser> {
  await ensureCsrfToken();
  const res = await apiFetch<{ user: AuthUser; csrfToken?: string }>(
    "/api/auth/refresh",
    { method: "POST" },
    true
  );
  if (res.data?.csrfToken) {
    inMemoryCsrfToken = res.data.csrfToken;
  }
  if (!res.data?.user) {
    throw new AuthApiError("server", "Unexpected response from server.");
  }
  return res.data.user;
}

export async function restoreSession(): Promise<AuthUser | null> {
  try {
    return await fetchMe();
  } catch (err) {
    if (err instanceof AuthApiError && err.statusCode === 401) {
      if (err.code === "TOKEN_EXPIRED") {
        try {
          return await refreshSession();
        } catch {
          return null;
        }
      }
      return null;
    }
    throw err;
  }
}

export async function logoutRequest(): Promise<void> {
  try {
    await ensureCsrfToken();
    await apiFetch<undefined>("/api/auth/logout", { method: "POST" }, true);
  } finally {
    inMemoryCsrfToken = null;
  }
}
