import type { ApplicationStatusKey } from "./admissions-data";

export interface AdmissionSubmitResult {
  ok: boolean;
  backendConfigured: boolean;
  message: string;
  referenceNumber?: string;
}

export interface AdmissionApplicationPayload {
  // Step 1: Student Details
  studentFullName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  bloodGroup?: string;
  applyingClass: string;
  academicYear: string;
  // Step 2: Parent / Guardian Details
  fatherName: string;
  fatherOccupation: string;
  fatherMobile: string;
  motherName: string;
  motherOccupation: string;
  motherMobile: string;
  guardianName?: string;
  guardianRelationship?: string;
  // Step 3: Contact Information
  primaryPhone: string;
  altPhone?: string;
  email: string;
  houseName: string;
  street: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
  // Step 4: Previous Academic Information
  previousSchoolName?: string;
  previousSchoolLocation?: string;
  previousClass?: string;
  previousBoard?: string;
  lastAcademicYear?: string;
  reasonForLeaving?: string;
  // Step 5: Document metadata (replace with FormData/signed upload URLs when backend is ready)
  documents: { field: string; fileName: string; sizeBytes: number; mimeType: string }[];
  // Step 6: Declaration
  declarationAccepted: boolean;
}

export interface AdmissionEnquiryPayload {
  parentName: string;
  email: string;
  mobile: string;
  studentName: string;
  interestedClass: string;
  contactMethod: string;
  message: string;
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

export interface StatusLookupResult {
  backendConfigured: boolean;
  found: boolean;
  message: string;
  record?: {
    referenceNumber: string;
    applicantName: string;
    appliedClass: string;
    status: ApplicationStatusKey;
    lastUpdated: string;
    nextSteps: string;
  };
}

/**
 * Isolated backend integration layer for Raynott Admissions.
 *
 * Replace each stub with a real `fetch("/api/admissions/...")` call once the
 * Express/Node API in `api/` is ready. Until then, these handlers honestly
 * report that the backend is not connected rather than faking submissions or
 * reference numbers.
 */
export async function submitAdmissionApplication(
  payload: AdmissionApplicationPayload
): Promise<AdmissionSubmitResult> {
  void payload;
  // TODO: POST multipart/form-data to `${process.env.NEXT_PUBLIC_API_URL}/admissions/apply`
  await new Promise((r) => setTimeout(r, 350));
  return {
    ok: false,
    backendConfigured: false,
    message:
      "Validation passed and your application is ready to submit, but the admissions backend API is not connected yet. No application or reference number has been generated. Your draft remains saved on this device.",
  };
}

export async function submitAdmissionEnquiry(
  payload: AdmissionEnquiryPayload
): Promise<AdmissionSubmitResult> {
  void payload;
  // TODO: POST JSON to `${process.env.NEXT_PUBLIC_API_URL}/admissions/enquiries`
  await new Promise((r) => setTimeout(r, 300));
  return {
    ok: false,
    backendConfigured: false,
    message:
      "Your enquiry details are valid, but the backend submission endpoint is not connected yet. Please reach out via phone, email, or WhatsApp in the Admission Helpdesk below.",
  };
}

export async function submitCampusVisit(
  payload: CampusVisitPayload
): Promise<AdmissionSubmitResult> {
  void payload;
  // TODO: POST JSON to `${process.env.NEXT_PUBLIC_API_URL}/admissions/campus-visits`
  await new Promise((r) => setTimeout(r, 300));
  return {
    ok: false,
    backendConfigured: false,
    message:
      "Your campus visit request passed validation, but booking persistence is not connected to a backend yet. Please call or email the Admissions Office to confirm your visit slot.",
  };
}

export async function submitAppointmentRequest(
  payload: AppointmentPayload
): Promise<AdmissionSubmitResult> {
  void payload;
  // TODO: POST JSON to `${process.env.NEXT_PUBLIC_API_URL}/admissions/appointments`
  await new Promise((r) => setTimeout(r, 300));
  return {
    ok: false,
    backendConfigured: false,
    message:
      "Your appointment request is valid, but the backend API is not connected yet. Please contact the Admissions Helpdesk directly to schedule your conversation.",
  };
}

export async function lookupAdmissionStatus(
  referenceNumber: string,
  contact: string
): Promise<StatusLookupResult> {
  void referenceNumber;
  void contact;
  // TODO: POST JSON to `${process.env.NEXT_PUBLIC_API_URL}/admissions/status`
  await new Promise((r) => setTimeout(r, 300));
  return {
    backendConfigured: false,
    found: false,
    message:
      "Live status tracking is not connected to a backend yet. Use the Development Preview selector below to inspect every status state design.",
  };
}
