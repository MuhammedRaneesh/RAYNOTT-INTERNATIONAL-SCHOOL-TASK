import mongoose, { Schema } from "mongoose";
import {
  ALL_DOCUMENT_FIELDS,
  APPLICATION_CLASS_OPTIONS,
  APPLICATION_STATUS_STATES,
  BLOOD_GROUP_OPTIONS,
  GENDER_OPTIONS,
  type ApplicationStatusKey,
  type DocumentFieldKey,
} from "./admissions.constants.js";

export interface ApplicationDocument {
  referenceNumber: string;
  academicYear: string;
  status: ApplicationStatusKey;
  statusHistory: {
    status: ApplicationStatusKey;
    note?: string;
    changedAt: Date;
    changedBy?: string;
  }[];
  student: {
    fullName: string;
    dateOfBirth: Date;
    gender: (typeof GENDER_OPTIONS)[number];
    nationality: string;
    bloodGroup?: (typeof BLOOD_GROUP_OPTIONS)[number];
    applyingClass: (typeof APPLICATION_CLASS_OPTIONS)[number];
  };
  father: {
    name: string;
    occupation?: string;
    mobile: string;
  };
  mother: {
    name: string;
    occupation?: string;
    mobile: string;
  };
  guardian: {
    name?: string;
    relationship?: string;
  };
  contact: {
    primaryPhone: string;
    altPhone?: string;
    email: string;
    address: {
      houseName: string;
      street?: string;
      city: string;
      district?: string;
      state: string;
      pinCode: string;
    };
  };
  previousAcademics: {
    schoolName?: string;
    location?: string;
    className?: string;
    board?: string;
    lastAcademicYear?: string;
    reasonForLeaving?: string;
  };
  documents: {
    field: DocumentFieldKey;
    originalName: string;
    storedName: string;
    relativePath: string;
    mimeType: string;
    sizeBytes: number;
    uploadedAt: Date;
  }[];
  declaration: {
    accepted: boolean;
    acceptedAt: Date;
  };
  contactEmail: string;
  contactPhones: string[];
  dedupeKey: string;
  adminNotes?: string;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const statusKeys = APPLICATION_STATUS_STATES.map((s) => s.key);

const applicationSchema = new Schema<ApplicationDocument>(
  {
    referenceNumber: { type: String, required: true, unique: true, index: true },
    academicYear: { type: String, required: true },
    status: {
      type: String,
      enum: statusKeys,
      default: "submitted",
      required: true,
    },
    statusHistory: [
      {
        status: { type: String, enum: statusKeys, required: true },
        note: { type: String },
        changedAt: { type: Date, required: true, default: Date.now },
        changedBy: { type: String },
      },
    ],
    student: {
      fullName: { type: String, required: true },
      dateOfBirth: { type: Date, required: true },
      gender: { type: String, enum: GENDER_OPTIONS, required: true },
      nationality: { type: String, required: true },
      bloodGroup: { type: String, enum: BLOOD_GROUP_OPTIONS },
      applyingClass: {
        type: String,
        enum: APPLICATION_CLASS_OPTIONS,
        required: true,
      },
    },
    father: {
      name: { type: String, required: true },
      occupation: { type: String },
      mobile: { type: String, required: true },
    },
    mother: {
      name: { type: String, required: true },
      occupation: { type: String },
      mobile: { type: String, required: true },
    },
    guardian: {
      name: { type: String },
      relationship: { type: String },
    },
    contact: {
      primaryPhone: { type: String, required: true },
      altPhone: { type: String },
      email: { type: String, required: true },
      address: {
        houseName: { type: String, required: true },
        street: { type: String },
        city: { type: String, required: true },
        district: { type: String },
        state: { type: String, required: true },
        pinCode: { type: String, required: true },
      },
    },
    previousAcademics: {
      schoolName: { type: String },
      location: { type: String },
      className: { type: String },
      board: { type: String },
      lastAcademicYear: { type: String },
      reasonForLeaving: { type: String },
    },
    documents: [
      {
        field: { type: String, enum: ALL_DOCUMENT_FIELDS, required: true },
        originalName: { type: String, required: true },
        storedName: { type: String, required: true },
        relativePath: { type: String, required: true },
        mimeType: { type: String, required: true },
        sizeBytes: { type: Number, required: true },
        uploadedAt: { type: Date, required: true, default: Date.now },
      },
    ],
    declaration: {
      accepted: { type: Boolean, required: true },
      acceptedAt: { type: Date, required: true },
    },
    contactEmail: { type: String, required: true, index: true },
    contactPhones: { type: [String], required: true, index: true },
    dedupeKey: { type: String, required: true },
    adminNotes: { type: String },
    deletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        const obj = ret as unknown as Record<string, unknown>;
        delete obj.dedupeKey;
        delete obj.contactEmail;
        delete obj.contactPhones;
        delete obj.adminNotes;
        delete obj.__v;

        if (Array.isArray(obj.documents)) {
          obj.documents = obj.documents.map((doc) => {
            const copy = { ...(doc as Record<string, unknown>) };
            delete copy.storedName;
            delete copy.relativePath;
            return copy;
          });
        }
        return obj;
      },
    },
  }
);

applicationSchema.index(
  { dedupeKey: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);
applicationSchema.index({ status: 1, createdAt: -1 });
applicationSchema.index({ "student.applyingClass": 1 });

export const ApplicationModel =
  (mongoose.models.Application as
    | mongoose.Model<ApplicationDocument>
    | undefined) ??
  mongoose.model<ApplicationDocument>("Application", applicationSchema);
