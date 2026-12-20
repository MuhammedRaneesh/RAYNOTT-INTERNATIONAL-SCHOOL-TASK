import axios from "axios";
import { apiClient } from "@/lib/api-client";
import type { ApplicationStatusKey } from "@/lib/admissions-data";

export interface AdmissionApplicationPayload {
  studentFullName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  bloodGroup?: string;
  applyingClass: string;
  academicYear: string;
  fatherName: string;
  fatherOccupation: string;
  fatherMobile: string;
  motherName: string;
  motherOccupation: string;
  motherMobile: string;
  guardianName?: string;
  guardianRelationship?: string;
  primaryPhone: string;
  altPhone?: string;
  email: string;
  houseName: string;
  street: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
  previousSchoolName?: string;
  previousSchoolLocation?: string;
  previousClass?: string;
  previousBoard?: string;
  lastAcademicYear?: string;
  reasonForLeaving?: string;
  declarationAccepted: boolean;
}

export interface SubmitApplicationVariables {
  payload: AdmissionApplicationPayload;
  files: Record<string, File>;
}

export interface AdmissionEnquiryPayload {
  parentName: string;
  email: string;
  mobile: string;
  studentName: string;
  interestedClass: string;
  contactMethod: string;
  message: string;
  source?: "home" | "admissions";
}

export interface CampusVisitPayload {
  parentName: string;
  email: string;
  mobile: string;
  visitDate: string;
  timeSlot: string;
  visitors: string;
  message: string;
}

export interface AppointmentPayload {
  parentName: string;
  contactNumber: string;
  email: string;
  purpose: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface StatusLookupPayload {
  referenceNumber: string;
  contact: string;
}

export interface StatusLookupRecord {
  referenceNumber: string;
  applicantName: string;
  appliedClass: string;
  status: ApplicationStatusKey;
  lastUpdated: string;
  nextSteps: string;
}

export interface ApiSuccessEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiErrorEnvelope {
  success?: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export interface ParsedApiError {
  message: string;
  fieldErrors?: Record<string, string>;
}

function resolveApiPath(path: string): string {
  const base = (apiClient.defaults.baseURL ?? "").replace(/\/+$/, "");
  const hasApiSuffix = base.endsWith("/api");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return hasApiSuffix ? normalized : `/api${normalized}`;
}

export function extractAdmissionApiError(error: unknown): ParsedApiError {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorEnvelope | undefined;
    const serverMessage =
      typeof data?.message === "string" && data.message.trim().length > 0
        ? data.message.trim()
        : undefined;
    const fieldErrors =
      data?.errors && typeof data.errors === "object"
        ? data.errors
        : undefined;

    if (serverMessage) {
      return { message: serverMessage, fieldErrors };
    }

    if (fieldErrors) {
      const firstFieldMessage = Object.values(fieldErrors)[0];
      if (firstFieldMessage) {
        return { message: firstFieldMessage, fieldErrors };
      }
    }

    if (!error.response) {
      return {
        message:
          "Unable to reach the server. Please check that the backend API is running.",
      };
    }

    return {
      message: "Something went wrong. Please try again.",
    };
  }

  return { message: "Something went wrong. Please try again." };
}

export async function submitAdmissionApplicationApi({
  payload,
  files,
}: SubmitApplicationVariables): Promise<
  ApiSuccessEnvelope<{ referenceNumber: string; status: string; submittedAt: string }>
> {
  const formData = new FormData();
  formData.append("data", JSON.stringify(payload));
  for (const [field, file] of Object.entries(files)) {
    formData.append(field, file);
  }

  const { data } = await apiClient.post<
    ApiSuccessEnvelope<{ referenceNumber: string; status: string; submittedAt: string }>
  >(resolveApiPath("/admissions/apply"), formData, {
    headers: { "Content-Type": undefined },
  });
  return data;
}

export async function submitEnquiryApi(
  payload: AdmissionEnquiryPayload
): Promise<ApiSuccessEnvelope<{ receivedAt: string }>> {
  const { data } = await apiClient.post<ApiSuccessEnvelope<{ receivedAt: string }>>(
    resolveApiPath("/enquiries"),
    {
      ...payload,
      source: payload.source ?? "admissions",
    }
  );
  return data;
}

export async function submitCampusVisitApi(
  payload: CampusVisitPayload
): Promise<ApiSuccessEnvelope<{ requestedAt: string }>> {
  const { data } = await apiClient.post<ApiSuccessEnvelope<{ requestedAt: string }>>(
    resolveApiPath("/campus-visits"),
    payload
  );
  return data;
}

export async function submitAppointmentApi(
  payload: AppointmentPayload
): Promise<ApiSuccessEnvelope<{ requestedAt: string }>> {
  const { data } = await apiClient.post<ApiSuccessEnvelope<{ requestedAt: string }>>(
    resolveApiPath("/appointments"),
    payload
  );
  return data;
}

export async function lookupAdmissionStatusApi(
  payload: StatusLookupPayload
): Promise<ApiSuccessEnvelope<{ found: boolean; record?: StatusLookupRecord }>> {
  const { data } = await apiClient.post<
    ApiSuccessEnvelope<{ found: boolean; record?: StatusLookupRecord }>
  >(resolveApiPath("/admissions/status"), payload);
  return data;
}
