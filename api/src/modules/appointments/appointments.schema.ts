import mongoose, { Schema } from "mongoose";
import {
  APPOINTMENT_PURPOSES,
  APPOINTMENT_STATUSES,
  type AppointmentPurpose,
  type AppointmentStatus,
} from "./appointments.constants.js";

export interface AppointmentDocument {
  parentName: string;
  contactNumber: string;
  email?: string;
  purpose: AppointmentPurpose;
  preferredDate: Date;
  preferredTime?: string;
  message?: string;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema = new Schema<AppointmentDocument>(
  {
    parentName: { type: String, required: true },
    contactNumber: { type: String, required: true },
    email: { type: String },
    purpose: { type: String, enum: APPOINTMENT_PURPOSES, required: true },
    preferredDate: { type: Date, required: true },
    preferredTime: { type: String },
    message: { type: String },
    status: {
      type: String,
      enum: APPOINTMENT_STATUSES,
      default: "requested",
      required: true,
    },
  },
  { timestamps: true }
);

export const AppointmentModel =
  (mongoose.models.Appointment as
    | mongoose.Model<AppointmentDocument>
    | undefined) ??
  mongoose.model<AppointmentDocument>("Appointment", appointmentSchema);
