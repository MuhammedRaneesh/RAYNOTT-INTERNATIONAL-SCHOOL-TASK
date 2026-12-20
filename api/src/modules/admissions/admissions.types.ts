import type {
  AllowedMimeType,
  ApplicationStatusKey,
  DocumentFieldKey,
} from "./admissions.constants.js";
export type {
  ApplicationBodyInput,
  StatusLookupInput,
} from "./admissions.validation.js";

export interface VerifiedUploadFile {
  field: DocumentFieldKey;
  originalName: string;
  tempPath: string;
  mimeType: AllowedMimeType;
  extension: string;
  sizeBytes: number;
}

export interface StoredDocument {
  field: DocumentFieldKey;
  originalName: string;
  storedName: string;
  relativePath: string;
  mimeType: AllowedMimeType;
  sizeBytes: number;
  uploadedAt: Date;
}

export interface StatusHistoryEntry {
  status: ApplicationStatusKey;
  note?: string;
  changedAt: Date;
  changedBy?: string;
}

export interface ApplicationSubmitResponseData {
  referenceNumber: string;
  status: "submitted";
  submittedAt: string;
}

export interface StatusLookupRecord {
  referenceNumber: string;
  applicantName: string;
  appliedClass: string;
  status: ApplicationStatusKey;
  lastUpdated: string;
  nextSteps: string;
}

export interface StatusLookupResponseData {
  found: boolean;
  record?: StatusLookupRecord;
}
