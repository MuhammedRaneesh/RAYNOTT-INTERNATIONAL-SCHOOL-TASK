import mongoose, { Schema, type HydratedDocument } from "mongoose";
import { hashPassword } from "../../utils/password.js";
import type { IUser, SafeUser } from "./user.types.js";

export type UserDocument = HydratedDocument<IUser>;

export function normalizeMobile(raw: string): string {
  return raw.replace(/[\s\-()]/g, "").trim();
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    mobile: {
      type: String,
      trim: true,
      set: (value: string | undefined) =>
        typeof value === "string" && value.trim().length > 0
          ? normalizeMobile(value)
          : undefined,
    },
    admissionNumber: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 60,
    },
    staffId: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 60,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    role: {
      type: String,
      enum: ["parent", "student", "staff"],
      required: [true, "Role is required"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.password;
        delete ret.__v;
        ret.id = String(ret._id);
        delete ret._id;
        return ret;
      },
    },
    toObject: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.password;
        delete ret.__v;
        ret.id = String(ret._id);
        delete ret._id;
        return ret;
      },
    },
  }
);

// Unique indexes accounting for optional fields via partialFilterExpression
userSchema.index(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: { email: { $type: "string" } },
  }
);
userSchema.index(
  { mobile: 1 },
  {
    unique: true,
    partialFilterExpression: { mobile: { $type: "string" } },
  }
);
userSchema.index(
  { admissionNumber: 1 },
  {
    unique: true,
    partialFilterExpression: { admissionNumber: { $type: "string" } },
  }
);
userSchema.index(
  { staffId: 1 },
  {
    unique: true,
    partialFilterExpression: { staffId: { $type: "string" } },
  }
);

userSchema.pre("validate", function () {
  if (this.role === "parent") {
    if (!this.email && !this.mobile) {
      this.invalidate(
        "email",
        "Parent account must have at least an email address or a mobile number."
      );
    }
  } else if (this.role === "student") {
    if (!this.admissionNumber) {
      this.invalidate(
        "admissionNumber",
        "Student account must have an admissionNumber."
      );
    }
  } else if (this.role === "staff") {
    if (!this.staffId) {
      this.invalidate("staffId", "Staff account must have a staffId.");
    }
  }
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  if (!this.password.startsWith("$2")) {
    this.password = await hashPassword(this.password);
  }
});

export function toSafeUser(user: UserDocument): SafeUser {
  return {
    id: user._id.toString(),
    name: user.name,
    role: user.role,
    ...(user.email ? { email: user.email } : {}),
    ...(user.mobile ? { mobile: user.mobile } : {}),
    ...(user.admissionNumber ? { admissionNumber: user.admissionNumber } : {}),
    ...(user.staffId ? { staffId: user.staffId } : {}),
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export const User =
  mongoose.models.User ?? mongoose.model<IUser>("User", userSchema);
