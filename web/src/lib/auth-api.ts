export type UserRole = "parent" | "student" | "staff";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  identifier: string;
  loggedInAt: string;
}

export const AUTH_STORAGE_KEY = "raynott_user_session";

export const ROLE_REDIRECT_PATHS: Record<UserRole, string> = {
  parent: "/dashboard/parent",
  student: "/dashboard/student",
  staff: "/dashboard/staff",
};

function deriveDisplayName(role: UserRole, identifier: string): string {
  const trimmed = identifier.trim();
  if (role === "parent" && trimmed.includes("@")) {
    const localPart = trimmed.split("@")[0] ?? "";
    const formatted = localPart
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
      .trim();
    if (formatted) return formatted;
  }
  if (role === "parent") return "Parent Account";
  if (role === "student") return `Student (${trimmed.toUpperCase()})`;
  return `Staff (${trimmed.toUpperCase()})`;
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (
      !parsed ||
      typeof parsed.identifier !== "string" ||
      (parsed.role !== "parent" &&
        parsed.role !== "student" &&
        parsed.role !== "staff")
    ) {
      return null;
    }
    return {
      id: typeof parsed.id === "string" ? parsed.id : "local-user",
      name:
        typeof parsed.name === "string"
          ? parsed.name
          : deriveDisplayName(parsed.role, parsed.identifier),
      role: parsed.role,
      identifier: parsed.identifier,
      loggedInAt:
        typeof parsed.loggedInAt === "string"
          ? parsed.loggedInAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveLocalSession(params: {
  role: UserRole;
  identifier: string;
}): AuthUser {
  const cleanIdentifier =
    params.role === "parent"
      ? params.identifier.trim()
      : params.identifier.trim().toUpperCase();

  const user: AuthUser = {
    id: `local-${params.role}-${Date.now()}`,
    name: deriveDisplayName(params.role, cleanIdentifier),
    role: params.role,
    identifier: cleanIdentifier,
    loggedInAt: new Date().toISOString(),
  };

  // Never store passwords in localStorage
  if (typeof window !== "undefined") {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  }

  return user;
}

export function clearLocalSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}
