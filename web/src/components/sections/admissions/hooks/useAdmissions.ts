"use client";

import { useMutation } from "@tanstack/react-query";
import {
  extractAdmissionApiError,
  lookupAdmissionStatusApi,
  submitAdmissionApplicationApi,
  submitAppointmentApi,
  submitCampusVisitApi,
  submitEnquiryApi,
  type AdmissionEnquiryPayload,
  type AppointmentPayload,
  type CampusVisitPayload,
  type StatusLookupPayload,
  type SubmitApplicationVariables,
} from "../api/admissions.api";

export { extractAdmissionApiError };

export function useSubmitApplicationMutation() {
  return useMutation({
    mutationFn: (variables: SubmitApplicationVariables) =>
      submitAdmissionApplicationApi(variables),
  });
}

export function useSubmitEnquiryMutation() {
  return useMutation({
    mutationFn: (payload: AdmissionEnquiryPayload) => submitEnquiryApi(payload),
  });
}

export function useSubmitCampusVisitMutation() {
  return useMutation({
    mutationFn: (payload: CampusVisitPayload) => submitCampusVisitApi(payload),
  });
}

export function useSubmitAppointmentMutation() {
  return useMutation({
    mutationFn: (payload: AppointmentPayload) => submitAppointmentApi(payload),
  });
}

export function useLookupStatusMutation() {
  return useMutation({
    mutationFn: (payload: StatusLookupPayload) =>
      lookupAdmissionStatusApi(payload),
  });
}
