import mongoose, { Schema } from "mongoose";
import {
  CAMPUS_VISIT_STATUSES,
  VISIT_TIME_SLOTS,
  type CampusVisitStatus,
  type VisitTimeSlot,
} from "./campus-visits.constants.js";

export interface CampusVisitDocument {
  parentName: string;
  email?: string;
  mobile: string;
  visitDate: Date;
  timeSlot: VisitTimeSlot;
  visitors: number;
  message?: string;
  status: CampusVisitStatus;
  createdAt: Date;
  updatedAt: Date;
}

const campusVisitSchema = new Schema<CampusVisitDocument>(
  {
    parentName: { type: String, required: true },
    email: { type: String },
    mobile: { type: String, required: true },
    visitDate: { type: Date, required: true },
    timeSlot: { type: String, enum: VISIT_TIME_SLOTS, required: true },
    visitors: { type: Number, required: true, min: 1, max: 6 },
    message: { type: String },
    status: {
      type: String,
      enum: CAMPUS_VISIT_STATUSES,
      default: "requested",
      required: true,
    },
  },
  { timestamps: true }
);

export const CampusVisitModel =
  (mongoose.models.CampusVisit as
    | mongoose.Model<CampusVisitDocument>
    | undefined) ??
  mongoose.model<CampusVisitDocument>("CampusVisit", campusVisitSchema);
