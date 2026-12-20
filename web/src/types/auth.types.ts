export type UserRole = "parent" | "student" | "staff";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  identifier?: string | null;
  phone?: string | null;
  emailVerified: boolean;
  image?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  user: AuthUser;
  session: {
    id: string;
    userId: string;
    expiresAt: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token?: string;
  user: AuthUser;
}

export interface DemoAccount {
  role: UserRole;
  label: string;
  email: string;
  password: string;
  identifier: string;
}
