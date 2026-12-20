"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React, { useRef, useState, useSyncExternalStore } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  FileTextIcon,
  Loader2Icon,
  PencilIcon,
  RotateCcwIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react";
import {
  ADMISSIONS_CONFIG,
  APPLICATION_CLASS_OPTIONS,
} from "@/lib/admissions-data";
import {
  extractAdmissionApiError,
  useSubmitApplicationMutation,
} from "@/components/sections/admissions/hooks/useAdmissions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  admissionApplicationSchema,
  type AdmissionApplicationFormValues,
} from "@/components/sections/admissions/validation/admissions.validation";

const DRAFT_KEY = "raynott_admission_draft_v1";

const STEPS = [
  { id: 1, title: "Student Details", short: "Student" },
  { id: 2, title: "Parent / Guardian", short: "Parents" },
  { id: 3, title: "Contact Information", short: "Contact" },
  { id: 4, title: "Previous Academics", short: "Academics" },
  { id: 5, title: "Document Upload", short: "Documents" },
  { id: 6, title: "Review & Declaration", short: "Review" },
];

const STEP_FIELDS: Record<number, FieldPath<AdmissionApplicationFormValues>[]> = {
  1: ["studentFullName", "dateOfBirth", "gender", "nationality", "applyingClass"],
  2: ["fatherName", "fatherMobile", "motherName", "motherMobile"],
  3: ["primaryPhone", "altPhone", "email", "houseName", "city", "state", "pinCode"],
  4: [],
  5: [],
  6: ["declarationAccepted"],
};

const DOC_FIELDS = [
  { key: "studentPhoto", label: "Student Photograph", required: true },
  { key: "birthCertificate", label: "Birth Certificate", required: true },
  { key: "transferCertificate", label: "Previous School Transfer Certificate (if applicable)", required: false },
  { key: "academicRecords", label: "Previous Academic Records (if applicable)", required: false },
  { key: "parentIdProof", label: "Parent Identity Proof", required: true },
  { key: "addressProof", label: "Address Proof", required: true },
];

const INITIAL_DATA: AdmissionApplicationFormValues = {
  studentFullName: "",
  dateOfBirth: "",
  gender: "",
  nationality: "Indian",
  bloodGroup: "",
  applyingClass: APPLICATION_CLASS_OPTIONS[0],
  academicYear: ADMISSIONS_CONFIG.academicYear,
  fatherName: "",
  fatherOccupation: "",
  fatherMobile: "",
  motherName: "",
  motherOccupation: "",
  motherMobile: "",
  guardianName: "",
  guardianRelationship: "",
  primaryPhone: "",
  altPhone: "",
  email: "",
  houseName: "",
  street: "",
  city: "",
  district: "",
  state: "",
  pinCode: "",
  previousSchoolName: "",
  previousSchoolLocation: "",
  previousClass: "",
  previousBoard: "",
  lastAcademicYear: "",
  reasonForLeaving: "",
  declarationAccepted: false,
};

interface UploadedDocMeta {
  fileName: string;
  sizeBytes: number;
  mimeType: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdmissionApplicationForm() {
  const [step, setStep] = useState(1);
  const [docs, setDocs] = useState<Record<string, UploadedDocMeta>>({});
  const [docFiles, setDocFiles] = useState<Record<string, File>>({});
  const [docErrors, setDocErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    message: string;
    referenceNumber?: string;
  } | null>(null);
  const [draftPromptDismissed, setDraftPromptDismissed] = useState(false);
  const submittingRef = useRef(false);

  const submitMutation = useSubmitApplicationMutation();

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<AdmissionApplicationFormValues>({
    resolver: zodResolver(admissionApplicationSchema),
    defaultValues: INITIAL_DATA,
    mode: "onTouched",
  });

  const hasSavedDraft = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      return () => window.removeEventListener("storage", onStoreChange);
    },
    () => {
      try {
        return Boolean(window.localStorage.getItem(DRAFT_KEY));
      } catch {
        return false;
      }
    },
    () => false
  );

  const handleLoadDraft = () => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AdmissionApplicationFormValues>;
        reset({ ...INITIAL_DATA, ...parsed, declarationAccepted: false });
        setSavedNotice("Saved draft restored.");
        window.setTimeout(() => setSavedNotice(null), 2500);
      }
    } catch {
      // Ignore storage errors
    }
    setDraftPromptDismissed(true);
  };

  const persistDraft = () => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(getValues()));
      setSavedNotice("Draft saved on this device.");
      window.setTimeout(() => setSavedNotice(null), 2500);
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleFileChange = (fieldKey: string, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const maxBytes = ADMISSIONS_CONFIG.maxUploadSizeMb * 1024 * 1024;
    if (!ADMISSIONS_CONFIG.acceptedFileTypes.includes(file.type)) {
      setDocErrors((prev) => ({
        ...prev,
        [fieldKey]: "Only JPG, PNG, or PDF files are accepted.",
      }));
      return;
    }
    if (file.size > maxBytes) {
      setDocErrors((prev) => ({
        ...prev,
        [fieldKey]: `File exceeds ${ADMISSIONS_CONFIG.maxUploadSizeMb} MB limit.`,
      }));
      return;
    }
    setDocs((prev) => ({
      ...prev,
      [fieldKey]: {
        fileName: file.name,
        sizeBytes: file.size,
        mimeType: file.type,
      },
    }));
    setDocFiles((prev) => ({
      ...prev,
      [fieldKey]: file,
    }));
    setDocErrors((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
  };

  const removeFile = (fieldKey: string) => {
    setDocs((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
    setDocFiles((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
  };

  const validateDocumentsStep = (): boolean => {
    const nextErrors: Record<string, string> = {};
    DOC_FIELDS.forEach((doc) => {
      if (doc.required && !docs[doc.key]) {
        nextErrors[doc.key] = "Please upload this required document.";
      }
    });
    setDocErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = async () => {
    const fields = STEP_FIELDS[step] ?? [];
    if (fields.length > 0) {
      const valid = await trigger(fields);
      if (!valid) return;
    }
    if (step === 5 && !validateDocumentsStep()) {
      return;
    }
    persistDraft();
    setStep((prev) => Math.min(6, prev + 1));
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const handleBack = () => {
    clearErrors();
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const handleClearDraft = () => {
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore
    }
    reset(INITIAL_DATA);
    setDocs({});
    setDocFiles({});
    setDocErrors({});
    setSubmitResult(null);
    setStep(1);
  };

  const onSubmit = async (values: AdmissionApplicationFormValues) => {
    if (submittingRef.current || submitMutation.isPending || submitResult?.ok) {
      return;
    }
    submittingRef.current = true;
    setSubmitResult(null);
    setDocErrors({});
    try {
      const res = await submitMutation.mutateAsync({
        payload: values,
        files: docFiles,
      });

      setSubmitResult({
        ok: true,
        message: res.message,
        referenceNumber: res.data?.referenceNumber,
      });
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
      setDocFiles({});
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      let firstErrorStep: number | null = null;

      if (parsed.fieldErrors) {
        const docKeySet = new Set(DOC_FIELDS.map((d) => d.key));
        const nextDocErrors: Record<string, string> = {};
        const stepEntries = Object.entries(STEP_FIELDS);

        for (const [key, msg] of Object.entries(parsed.fieldErrors)) {
          if (docKeySet.has(key)) {
            nextDocErrors[key] = msg;
            if (firstErrorStep === null || 5 < firstErrorStep) {
              firstErrorStep = 5;
            }
          } else if (key in INITIAL_DATA) {
            const fieldKey = key as FieldPath<AdmissionApplicationFormValues>;
            setError(fieldKey, { message: msg });
            const matchedStep = stepEntries.find(([, list]) =>
              list.includes(fieldKey)
            );
            const stepNum = matchedStep ? Number(matchedStep[0]) : 6;
            if (firstErrorStep === null || stepNum < firstErrorStep) {
              firstErrorStep = stepNum;
            }
          }
        }

        if (Object.keys(nextDocErrors).length > 0) {
          setDocErrors(nextDocErrors);
        }
      }

      const fieldSummary = parsed.fieldErrors
        ? Object.values(parsed.fieldErrors).slice(0, 3).join(" ")
        : "";
      setSubmitResult({
        ok: false,
        message: fieldSummary
          ? `${parsed.message} ${fieldSummary}`
          : parsed.message,
      });

      if (firstErrorStep !== null && firstErrorStep < step) {
        setStep(firstErrorStep);
        window.scrollTo({ top: 140, behavior: "smooth" });
      }
    } finally {
      submittingRef.current = false;
    }
  };

  const reviewValues = step === 6 ? getValues() : INITIAL_DATA;
  const progressPercent = Math.round((step / STEPS.length) * 100);
  const selectClass =
    "flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20";

  return (
    <div className="flex flex-col gap-7">
      {hasSavedDraft && !draftPromptDismissed && (
        <div className="rounded-[12px] border border-primary/25 bg-sky/35 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-dark">
          <span>You have a saved admission draft on this device.</span>
          <div className="flex items-center gap-2">
            <Button type="button" variant="default" size="sm" onClick={handleLoadDraft}>
              Resume Draft
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setDraftPromptDismissed(true)}
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      <div className="rounded-[16px] border border-line bg-white p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Badge variant="accent">Academic Year {ADMISSIONS_CONFIG.academicYear}</Badge>
            <span className="text-[13.5px] font-semibold text-muted-foreground">
              Step {step} of {STEPS.length} — {STEPS[step - 1].title}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="text-[12.5px] font-semibold text-whatsapp">
                {savedNotice}
              </span>
            )}
            <button
              type="button"
              onClick={handleClearDraft}
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
            >
              <RotateCcwIcon className="size-3.5" />
              <span>Reset Draft</span>
            </button>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-mist overflow-hidden" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STEPS.map((s) => {
            const done = s.id < step;
            const current = s.id === step;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (s.id <= step) setStep(s.id);
                  }}
                  disabled={s.id > step}
                  className={cn(
                    "w-full rounded-btn px-2.5 py-2 text-left text-[12px] font-semibold flex items-center gap-1.5 border transition-colors",
                    current
                      ? "border-primary bg-primary text-white"
                      : done
                        ? "border-line bg-mist text-primary cursor-pointer hover:border-primary/40"
                        : "border-line/70 bg-white text-muted-foreground cursor-not-allowed"
                  )}
                >
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold">
                    {done ? <CheckIcon className="size-3" /> : s.id}
                  </span>
                  <span className="truncate">{s.short}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(onSubmit)(e)}
        noValidate
        className="rounded-[18px] border border-line bg-white p-6 sm:p-8 lg:p-10 flex flex-col gap-7"
      >
        <div className="border-b border-line pb-4">
          <h2 className="font-display text-[24px] font-bold text-dark">
            Step {step}: {STEPS[step - 1].title}
          </h2>
        </div>

        {submitResult && !submitResult.ok && step !== 6 && (
          <div
            role="alert"
            className="rounded-card border border-destructive/30 bg-red-50 p-4 text-[14px] leading-[1.6] text-destructive flex items-start gap-3"
          >
            <AlertCircleIcon className="size-5 shrink-0 mt-0.5 text-destructive" />
            <span>{submitResult.message}</span>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="studentFullName">Student&apos;s Full Name *</Label>
              <Input id="studentFullName" placeholder="As shown on birth certificate" {...register("studentFullName")} />
              {errors.studentFullName && <p role="alert" className="text-[12.5px] text-destructive">{errors.studentFullName.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} />
              {errors.dateOfBirth && <p role="alert" className="text-[12.5px] text-destructive">{errors.dateOfBirth.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="gender">Gender *</Label>
              <select id="gender" className={selectClass} {...register("gender")}>
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {errors.gender && <p role="alert" className="text-[12.5px] text-destructive">{errors.gender.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input id="nationality" {...register("nationality")} />
              {errors.nationality && <p role="alert" className="text-[12.5px] text-destructive">{errors.nationality.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bloodGroup">Blood Group (optional)</Label>
              <select id="bloodGroup" className={selectClass} {...register("bloodGroup")}>
                <option value="">Select blood group</option>
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="applyingClass">Applying for Class *</Label>
              <select id="applyingClass" className={selectClass} {...register("applyingClass")}>
                {APPLICATION_CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
              {errors.applyingClass && <p role="alert" className="text-[12.5px] text-destructive">{errors.applyingClass.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="academicYear">Academic Year</Label>
              <Input id="academicYear" readOnly className="bg-mist" {...register("academicYear")} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fatherName">Father&apos;s Full Name *</Label>
              <Input id="fatherName" {...register("fatherName")} />
              {errors.fatherName && <p role="alert" className="text-[12.5px] text-destructive">{errors.fatherName.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fatherOccupation">Father&apos;s Occupation</Label>
              <Input id="fatherOccupation" {...register("fatherOccupation")} />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="fatherMobile">Father&apos;s Mobile Number *</Label>
              <Input id="fatherMobile" type="tel" placeholder="+91 98000 00000" {...register("fatherMobile")} />
              {errors.fatherMobile && <p role="alert" className="text-[12.5px] text-destructive">{errors.fatherMobile.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="motherName">Mother&apos;s Full Name *</Label>
              <Input id="motherName" {...register("motherName")} />
              {errors.motherName && <p role="alert" className="text-[12.5px] text-destructive">{errors.motherName.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="motherOccupation">Mother&apos;s Occupation</Label>
              <Input id="motherOccupation" {...register("motherOccupation")} />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="motherMobile">Mother&apos;s Mobile Number *</Label>
              <Input id="motherMobile" type="tel" placeholder="+91 98000 00000" {...register("motherMobile")} />
              {errors.motherMobile && <p role="alert" className="text-[12.5px] text-destructive">{errors.motherMobile.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="guardianName">Guardian Name (if applicable)</Label>
              <Input id="guardianName" {...register("guardianName")} />
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="guardianRelationship">Guardian Relationship (if applicable)</Label>
              <Input id="guardianRelationship" {...register("guardianRelationship")} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="primaryPhone">Primary Contact Number *</Label>
              <Input id="primaryPhone" type="tel" placeholder="+91 98000 00000" {...register("primaryPhone")} />
              {errors.primaryPhone && <p role="alert" className="text-[12.5px] text-destructive">{errors.primaryPhone.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="altPhone">Alternative Contact Number</Label>
              <Input id="altPhone" type="tel" {...register("altPhone")} />
              {errors.altPhone && <p role="alert" className="text-[12.5px] text-destructive">{errors.altPhone.message}</p>}
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="parent@email.com" {...register("email")} />
              {errors.email && <p role="alert" className="text-[12.5px] text-destructive">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="houseName">House / Building Name *</Label>
              <Input id="houseName" {...register("houseName")} />
              {errors.houseName && <p role="alert" className="text-[12.5px] text-destructive">{errors.houseName.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="street">Street</Label>
              <Input id="street" {...register("street")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="city">City *</Label>
              <Input id="city" {...register("city")} />
              {errors.city && <p role="alert" className="text-[12.5px] text-destructive">{errors.city.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="district">District</Label>
              <Input id="district" {...register("district")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="state">State *</Label>
              <Input id="state" {...register("state")} />
              {errors.state && <p role="alert" className="text-[12.5px] text-destructive">{errors.state.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pinCode">PIN Code *</Label>
              <Input id="pinCode" inputMode="numeric" maxLength={6} placeholder="560103" {...register("pinCode")} />
              {errors.pinCode && <p role="alert" className="text-[12.5px] text-destructive">{errors.pinCode.message}</p>}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <p className="sm:col-span-2 text-[14px] text-muted-foreground">
              Leave fields blank if applying for first-time Nursery / entry-level admission.
            </p>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="previousSchoolName">Previous School Name</Label>
              <Input id="previousSchoolName" {...register("previousSchoolName")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousSchoolLocation">Previous School Location</Label>
              <Input id="previousSchoolLocation" {...register("previousSchoolLocation")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousClass">Previous Class</Label>
              <Input id="previousClass" {...register("previousClass")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousBoard">Previous Academic Board</Label>
              <Input id="previousBoard" placeholder="e.g., CBSE, ICSE, State Board, IB" {...register("previousBoard")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="lastAcademicYear">Last Academic Year</Label>
              <Input id="lastAcademicYear" placeholder="e.g., 2026–27" {...register("lastAcademicYear")} />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="reasonForLeaving">Reason for Leaving (optional)</Label>
              <Textarea id="reasonForLeaving" {...register("reasonForLeaving")} />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="flex flex-col gap-4">
            <p className="text-[14px] text-muted-foreground">
              Accepted formats: <strong className="text-ink">{ADMISSIONS_CONFIG.acceptedExtensionsLabel}</strong>. Files are validated on upload and stored securely with your application.
            </p>
            <div className="divide-y divide-line border-y border-line">
              {DOC_FIELDS.map((doc) => {
                const uploaded = docs[doc.key];
                return (
                  <div
                    key={doc.key}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-btn bg-mist text-primary mt-0.5">
                        <FileTextIcon className="size-4" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[14.5px] font-semibold text-dark">
                          {doc.label}{" "}
                          {doc.required && <span className="text-destructive">*</span>}
                        </span>
                        {uploaded ? (
                          <span className="text-[12.5px] font-medium text-whatsapp">
                            {uploaded.fileName} ({formatFileSize(uploaded.sizeBytes)})
                          </span>
                        ) : (
                          <span className="text-[12.5px] text-muted-foreground">
                            No file selected
                          </span>
                        )}
                        {docErrors[doc.key] && (
                          <span role="alert" className="text-[12.5px] text-destructive">
                            {docErrors[doc.key]}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-btn border border-primary px-3.5 text-[13px] font-bold text-primary hover:bg-mist transition-colors">
                        <UploadIcon className="size-3.5" />
                        <span>{uploaded ? "Replace" : "Choose File"}</span>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          className="sr-only"
                          onChange={(e) => handleFileChange(doc.key, e.target.files)}
                        />
                      </label>
                      {uploaded && (
                        <button
                          type="button"
                          onClick={() => removeFile(doc.key)}
                          aria-label={`Remove ${doc.label}`}
                          className="inline-flex size-9 items-center justify-center rounded-btn border border-line text-muted-foreground hover:border-destructive hover:text-destructive transition-colors cursor-pointer"
                        >
                          <Trash2Icon className="size-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="flex flex-col gap-6">
            {submitResult && (
              <div
                role="status"
                className={
                  submitResult.ok
                    ? "rounded-card border border-[#C6F0D6] bg-[#ECFDF3] p-5 text-[14px] leading-[1.6] text-dark flex flex-col gap-1.5"
                    : "rounded-card border border-destructive/30 bg-red-50 p-4 text-[14px] leading-[1.6] text-destructive flex items-start gap-3"
                }
              >
                {submitResult.ok ? (
                  <>
                    <p className="font-display text-[17px] font-bold text-[#15803D]">
                      {submitResult.message}
                    </p>
                    {submitResult.referenceNumber && (
                      <p>
                        Reference Number:{" "}
                        <strong className="font-display text-[16px]">
                          {submitResult.referenceNumber}
                        </strong>{" "}
                        — save this to track your admission status.
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <AlertCircleIcon className="size-5 shrink-0 mt-0.5 text-destructive" />
                    <span>{submitResult.message}</span>
                  </>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Student Details</h3>
                  <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink"><strong>Name:</strong> {reviewValues.studentFullName || "—"}</p>
                <p className="text-[14px] text-ink"><strong>DOB / Gender:</strong> {reviewValues.dateOfBirth || "—"} · {reviewValues.gender || "—"}</p>
                <p className="text-[14px] text-ink"><strong>Class:</strong> {reviewValues.applyingClass} ({reviewValues.academicYear})</p>
              </div>

              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Parent / Guardian</h3>
                  <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink"><strong>Father:</strong> {reviewValues.fatherName || "—"} ({reviewValues.fatherMobile || "—"})</p>
                <p className="text-[14px] text-ink"><strong>Mother:</strong> {reviewValues.motherName || "—"} ({reviewValues.motherMobile || "—"})</p>
              </div>

              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Contact &amp; Address</h3>
                  <button type="button" onClick={() => setStep(3)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink"><strong>Phone / Email:</strong> {reviewValues.primaryPhone || "—"} · {reviewValues.email || "—"}</p>
                <p className="text-[14px] text-ink">{[reviewValues.houseName, reviewValues.street, reviewValues.city, reviewValues.state, reviewValues.pinCode].filter(Boolean).join(", ") || "—"}</p>
              </div>

              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Documents Selected</h3>
                  <button type="button" onClick={() => setStep(5)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink">
                  {Object.keys(docs).length} file(s) attached
                </p>
                <p className="text-[13px] text-muted-foreground">
                  Previous School: {reviewValues.previousSchoolName || "Not provided"}
                </p>
              </div>
            </div>

            <div className="rounded-card border border-line p-5 flex flex-col gap-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 size-4 rounded border-input text-primary focus:ring-primary"
                  {...register("declarationAccepted")}
                />
                <span className="text-[14px] leading-[1.6] text-ink">
                  I confirm that the information provided in this application is accurate and complete to the best of my knowledge.
                </span>
              </label>
              {errors.declarationAccepted && (
                <p role="alert" className="text-[12.5px] font-medium text-destructive">
                  {errors.declarationAccepted.message}
                </p>
              )}
              <p className="text-[12.5px] text-muted-foreground">
                Privacy notice: Information entered here is used solely for admission review and communication with the parent or guardian.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div>
            {step > 1 && !submitResult?.ok && (
              <Button type="button" variant="outline" size="lg" onClick={handleBack} className="h-11 px-5">
                <ArrowLeftIcon className="size-4" />
                <span>Back</span>
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {submitResult?.ok ? (
              <>
                <Button type="button" variant="outline" size="lg" onClick={handleClearDraft} className="h-11 px-5">
                  Start New Application
                </Button>
                <Button asChild variant="accent" size="lg" className="h-11 px-6">
                  <Link href="/admissions/status">
                    <span>Track Status</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </Button>
              </>
            ) : step < 6 ? (
              <Button type="button" variant="default" size="lg" onClick={() => void handleNext()} className="h-11 px-6">
                <span>Save &amp; Continue</span>
                <ArrowRightIcon className="size-4" />
              </Button>
            ) : (
              <Button type="submit" variant="accent" size="lg" disabled={submitMutation.isPending} className="h-11 px-7">
                {submitMutation.isPending && <Loader2Icon className="size-4 animate-spin" />}
                <span>Submit Application</span>
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
