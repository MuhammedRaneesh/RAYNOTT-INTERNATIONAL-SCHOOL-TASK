import mongoose, { Schema } from "mongoose";
import {
  CONTACT_METHODS,
  ENQUIRY_SOURCES,
  ENQUIRY_STATUSES,
  type ContactMethod,
  type EnquirySource,
  type EnquiryStatus,
} from "./enquiries.constants.js";

export interface EnquiryDocument {
  parentName: string;
  email?: string;
  mobile: string;
  studentName: string;
  interestedClass: string;
  contactMethod: ContactMethod;
  message?: string;
  source: EnquirySource;
  status: EnquiryStatus;
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<EnquiryDocument>(
  {
    parentName: { type: String, required: true },
    email: { type: String },
    mobile: { type: String, required: true },
    studentName: { type: String, required: true },
    interestedClass: { type: String, required: true },
    contactMethod: {
      type: String,
      enum: CONTACT_METHODS,
      default: "Phone Call",
      required: true,
    },
    message: { type: String },
    source: {
      type: String,
      enum: ENQUIRY_SOURCES,
      default: "admissions",
      required: true,
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
      required: true,
    },
  },
  { timestamps: true }
);

export const EnquiryModel =
  (mongoose.models.Enquiry as mongoose.Model<EnquiryDocument> | undefined) ??
  mongoose.model<EnquiryDocument>("Enquiry", enquirySchema);
