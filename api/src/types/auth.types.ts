export type UserRole = "parent" | "student" | "staff";

export interface SeedUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  identifier: string;
  phone: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  identifier?: string | null;
  phone?: string | null;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  id: string;
  userId: string;
  expiresAt: Date;
  token: string;
  ipAddress?: string | null;
  userAgent?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
