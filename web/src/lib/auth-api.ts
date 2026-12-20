import { apiClient } from "@/lib/api-client";
export { ROLE_REDIRECT_PATHS } from "@/lib/auth-config";
import type {
  AuthSession,
  DemoAccount,
  LoginCredentials,
  LoginResponse,
  UserRole,
} from "@/types/auth.types";

export type { AuthSession, AuthUser, UserRole } from "@/types/auth.types";

export const DEMO_ACCOUNTS: Record<UserRole, DemoAccount> = {
  parent: {
    role: "parent",
    label: "Parent Test Account",
    email: "parent@raynott.test",
    password: "Parent@1234",
    identifier: "PAR-2026-001",
  },
  student: {
    role: "student",
    label: "Student Test Account",
    email: "student@raynott.test",
    password: "Student@1234",
    identifier: "RIS-2026-001",
  },
  staff: {
    role: "staff",
    label: "Staff Test Account",
    email: "staff@raynott.test",
    password: "Staff@1234",
    identifier: "STF-1042",
  },
};

export async function getSession(): Promise<AuthSession | null> {
  const { data } = await apiClient.get<AuthSession | null>(
    "/api/auth/get-session"
  );
  if (!data || !data.user) {
    return null;
  }
  return data;
}

export async function loginWithEmail(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(
    "/api/auth/sign-in/email",
    credentials
  );
  return data;
}

export async function logoutSession(): Promise<void> {
  await apiClient.post("/api/auth/sign-out", {});
}
