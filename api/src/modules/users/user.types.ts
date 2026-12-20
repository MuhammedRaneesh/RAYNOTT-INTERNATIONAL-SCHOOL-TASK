export type UserRole = "parent" | "student" | "staff";

export interface IUser {
  name: string;
  email?: string;
  mobile?: string;
  admissionNumber?: string;
  staffId?: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SafeUser {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  mobile?: string;
  admissionNumber?: string;
  staffId?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
