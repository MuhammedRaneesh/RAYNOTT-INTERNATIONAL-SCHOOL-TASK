import type { UserRole } from "@/types/auth.types";

export const ROLE_REDIRECT_PATHS: Record<UserRole, string> = {
  parent: "/dashboard/parent",
  student: "/dashboard/student",
  staff: "/dashboard/staff",
};

export const PROTECTED_ROUTE_ROLES: { prefix: string; role: UserRole }[] = [
  { prefix: "/dashboard/parent", role: "parent" },
  { prefix: "/dashboard/student", role: "student" },
  { prefix: "/dashboard/staff", role: "staff" },
];

export const CORNER_ROUTE_ROLES: { prefix: string; role: UserRole }[] = [
  { prefix: "/parent-corner", role: "parent" },
  { prefix: "/student-corner", role: "student" },
  { prefix: "/pay-fees", role: "parent" },
];

export const LOGIN_PATH = "/login";

export const BETTER_AUTH_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
] as const;

export function getRequiredRoleForPath(pathname: string): UserRole | null {
  const match = PROTECTED_ROUTE_ROLES.find(
    (entry) =>
      pathname === entry.prefix || pathname.startsWith(`${entry.prefix}/`)
  );
  return match?.role ?? null;
}

export function getCornerRoleForPath(pathname: string): UserRole | null {
  const match = CORNER_ROUTE_ROLES.find(
    (entry) =>
      pathname === entry.prefix || pathname.startsWith(`${entry.prefix}/`)
  );
  return match?.role ?? null;
}

export function isUserRole(value: unknown): value is UserRole {
  return value === "parent" || value === "student" || value === "staff";
}
