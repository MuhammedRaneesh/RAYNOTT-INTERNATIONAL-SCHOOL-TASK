"use client";

import React, { useState, useSyncExternalStore } from "react";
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
import { submitAdmissionApplication } from "@/lib/admissions-api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const DRAFT_KEY = "raynott_admission_draft_v1";

const STEPS = [
  { id: 1, title: "Student Details", short: "Student" },
  { id: 2, title: "Parent / Guardian", short: "Parents" },
  { id: 3, title: "Contact Information", short: "Contact" },
  { id: 4, title: "Previous Academics", short: "Academics" },
  { id: 5, title: "Document Upload", short: "Documents" },
  { id: 6, title: "Review & Declaration", short: "Review" },
];

const DOC_FIELDS = [
  { key: "studentPhoto", label: "Student Photograph", required: true },
  { key: "birthCertificate", label: "Birth Certificate", required: true },
  { key: "transferCertificate", label: "Previous School Transfer Certificate (if applicable)", required: false },
  { key: "academicRecords", label: "Previous Academic Records (if applicable)", required: false },
  { key: "parentIdProof", label: "Parent Identity Proof", required: true },
  { key: "addressProof", label: "Address Proof", required: true },
];

interface FormData {
  studentFullName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  bloodGroup: string;
  applyingClass: string;
  academicYear: string;
  fatherName: string;
  fatherOccupation: string;
  fatherMobile: string;
  motherName: string;
  motherOccupation: string;
  motherMobile: string;
  guardianName: string;
  guardianRelationship: string;
  primaryPhone: string;
  altPhone: string;
  email: string;
  houseName: string;
  street: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
  previousSchoolName: string;
  previousSchoolLocation: string;
  previousClass: string;
  previousBoard: string;
  lastAcademicYear: string;
  reasonForLeaving: string;
  declarationAccepted: boolean;
}

const INITIAL_DATA: FormData = {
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
  const [form, setForm] = useState<FormData>(INITIAL_DATA);
  const [docs, setDocs] = useState<Record<string, UploadedDocMeta>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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
  const [draftPromptDismissed, setDraftPromptDismissed] = useState(false);

  const handleLoadDraft = () => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<FormData>;
        setForm((prev) => ({ ...prev, ...parsed, declarationAccepted: false }));
        setSavedNotice("Saved draft restored.");
        window.setTimeout(() => setSavedNotice(null), 2500);
      }
    } catch {
      // Ignore storage errors
    }
    setDraftPromptDismissed(true);
  };

  const persistDraft = (data: FormData) => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      setSavedNotice("Draft saved on this device.");
      window.setTimeout(() => setSavedNotice(null), 2500);
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const nextValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (submitNotice) setSubmitNotice(null);
  };

  const handleFileChange = (fieldKey: string, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const maxBytes = ADMISSIONS_CONFIG.maxUploadSizeMb * 1024 * 1024;
    if (!ADMISSIONS_CONFIG.acceptedFileTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [fieldKey]: "Only JPG, PNG, or PDF files are accepted.",
      }));
      return;
    }
    if (file.size > maxBytes) {
      setErrors((prev) => ({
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
    setErrors((prev) => {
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
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    const phoneRegex = /^[+\d\s-]{8,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (targetStep === 1) {
      if (!form.studentFullName.trim()) nextErrors.studentFullName = "Student's full name is required.";
      if (!form.dateOfBirth) nextErrors.dateOfBirth = "Date of birth is required.";
      if (!form.gender) nextErrors.gender = "Please select gender.";
      if (!form.nationality.trim()) nextErrors.nationality = "Nationality is required.";
      if (!form.applyingClass) nextErrors.applyingClass = "Select a class.";
    }

    if (targetStep === 2) {
      if (!form.fatherName.trim()) nextErrors.fatherName = "Father's full name is required.";
      if (!phoneRegex.test(form.fatherMobile.trim()))
        nextErrors.fatherMobile = "Enter a valid mobile number.";
      if (!form.motherName.trim()) nextErrors.motherName = "Mother's full name is required.";
      if (!phoneRegex.test(form.motherMobile.trim()))
        nextErrors.motherMobile = "Enter a valid mobile number.";
    }

    if (targetStep === 3) {
      if (!phoneRegex.test(form.primaryPhone.trim()))
        nextErrors.primaryPhone = "Enter a valid primary contact number.";
      if (form.altPhone && !phoneRegex.test(form.altPhone.trim()))
        nextErrors.altPhone = "Enter a valid alternative number.";
      if (!emailRegex.test(form.email.trim()))
        nextErrors.email = "Enter a valid email address.";
      if (!form.houseName.trim()) nextErrors.houseName = "House / building name is required.";
      if (!form.city.trim()) nextErrors.city = "City is required.";
      if (!form.state.trim()) nextErrors.state = "State is required.";
      if (!/^\d{6}$/.test(form.pinCode.trim()))
        nextErrors.pinCode = "Enter a valid 6-digit PIN code.";
    }

    if (targetStep === 5) {
      DOC_FIELDS.forEach((doc) => {
        if (doc.required && !docs[doc.key]) {
          nextErrors[doc.key] = "Please upload this required document.";
        }
      });
    }

    if (targetStep === 6) {
      if (!form.declarationAccepted) {
        nextErrors.declarationAccepted =
          "Please confirm the declaration before submitting.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    persistDraft(form);
    setStep((prev) => Math.min(6, prev + 1));
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const handleClearDraft = () => {
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore
    }
    setForm(INITIAL_DATA);
    setDocs({});
    setErrors({});
    setSubmitNotice(null);
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(6)) return;
    if (submitting) return;

    setSubmitting(true);
    setSubmitNotice(null);
    const res = await submitAdmissionApplication({
      ...form,
      documents: Object.entries(docs).map(([field, meta]) => ({
        field,
        ...meta,
      })),
    });
    setSubmitting(false);
    setSubmitNotice(res.message);
  };

  const progressPercent = Math.round((step / STEPS.length) * 100);
  const selectClass =
    "flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20";

  return (
    <div className="flex flex-col gap-7">
      {/* Resume Saved Draft Banner */}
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

      {/* Progress Bar & Step Labels */}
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

        {/* Linear Progress Track */}
        <div className="h-2 w-full rounded-full bg-mist overflow-hidden" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Pills */}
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

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[18px] border border-line bg-white p-6 sm:p-8 lg:p-10 flex flex-col gap-7"
      >
        <div className="border-b border-line pb-4">
          <h2 className="font-display text-[24px] font-bold text-dark">
            Step {step}: {STEPS[step - 1].title}
          </h2>
        </div>

        {/* STEP 1: STUDENT DETAILS */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="studentFullName">Student&apos;s Full Name *</Label>
              <Input id="studentFullName" name="studentFullName" value={form.studentFullName} onChange={handleField} placeholder="As shown on birth certificate" />
              {errors.studentFullName && <p role="alert" className="text-[12.5px] text-destructive">{errors.studentFullName}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input id="dateOfBirth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleField} />
              {errors.dateOfBirth && <p role="alert" className="text-[12.5px] text-destructive">{errors.dateOfBirth}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="gender">Gender *</Label>
              <select id="gender" name="gender" value={form.gender} onChange={handleField} className={selectClass}>
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {errors.gender && <p role="alert" className="text-[12.5px] text-destructive">{errors.gender}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input id="nationality" name="nationality" value={form.nationality} onChange={handleField} />
              {errors.nationality && <p role="alert" className="text-[12.5px] text-destructive">{errors.nationality}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bloodGroup">Blood Group (optional)</Label>
              <select id="bloodGroup" name="bloodGroup" value={form.bloodGroup} onChange={handleField} className={selectClass}>
                <option value="">Select blood group</option>
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="applyingClass">Applying for Class *</Label>
              <select id="applyingClass" name="applyingClass" value={form.applyingClass} onChange={handleField} className={selectClass}>
                {APPLICATION_CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
              {errors.applyingClass && <p role="alert" className="text-[12.5px] text-destructive">{errors.applyingClass}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="academicYear">Academic Year</Label>
              <Input id="academicYear" name="academicYear" value={form.academicYear} readOnly className="bg-mist" />
            </div>
          </div>
        )}

        {/* STEP 2: PARENT / GUARDIAN DETAILS */}
        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fatherName">Father&apos;s Full Name *</Label>
              <Input id="fatherName" name="fatherName" value={form.fatherName} onChange={handleField} />
              {errors.fatherName && <p role="alert" className="text-[12.5px] text-destructive">{errors.fatherName}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fatherOccupation">Father&apos;s Occupation</Label>
              <Input id="fatherOccupation" name="fatherOccupation" value={form.fatherOccupation} onChange={handleField} />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="fatherMobile">Father&apos;s Mobile Number *</Label>
              <Input id="fatherMobile" name="fatherMobile" type="tel" value={form.fatherMobile} onChange={handleField} placeholder="+91 98000 00000" />
              {errors.fatherMobile && <p role="alert" className="text-[12.5px] text-destructive">{errors.fatherMobile}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="motherName">Mother&apos;s Full Name *</Label>
              <Input id="motherName" name="motherName" value={form.motherName} onChange={handleField} />
              {errors.motherName && <p role="alert" className="text-[12.5px] text-destructive">{errors.motherName}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="motherOccupation">Mother&apos;s Occupation</Label>
              <Input id="motherOccupation" name="motherOccupation" value={form.motherOccupation} onChange={handleField} />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="motherMobile">Mother&apos;s Mobile Number *</Label>
              <Input id="motherMobile" name="motherMobile" type="tel" value={form.motherMobile} onChange={handleField} placeholder="+91 98000 00000" />
              {errors.motherMobile && <p role="alert" className="text-[12.5px] text-destructive">{errors.motherMobile}</p>}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="guardianName">Guardian Name (if applicable)</Label>
              <Input id="guardianName" name="guardianName" value={form.guardianName} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-line">
              <Label htmlFor="guardianRelationship">Guardian Relationship (if applicable)</Label>
              <Input id="guardianRelationship" name="guardianRelationship" value={form.guardianRelationship} onChange={handleField} />
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT INFORMATION */}
        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="primaryPhone">Primary Contact Number *</Label>
              <Input id="primaryPhone" name="primaryPhone" type="tel" value={form.primaryPhone} onChange={handleField} placeholder="+91 98000 00000" />
              {errors.primaryPhone && <p role="alert" className="text-[12.5px] text-destructive">{errors.primaryPhone}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="altPhone">Alternative Contact Number</Label>
              <Input id="altPhone" name="altPhone" type="tel" value={form.altPhone} onChange={handleField} />
              {errors.altPhone && <p role="alert" className="text-[12.5px] text-destructive">{errors.altPhone}</p>}
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" name="email" type="email" value={form.email} onChange={handleField} placeholder="parent@email.com" />
              {errors.email && <p role="alert" className="text-[12.5px] text-destructive">{errors.email}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="houseName">House / Building Name *</Label>
              <Input id="houseName" name="houseName" value={form.houseName} onChange={handleField} />
              {errors.houseName && <p role="alert" className="text-[12.5px] text-destructive">{errors.houseName}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="street">Street</Label>
              <Input id="street" name="street" value={form.street} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="city">City *</Label>
              <Input id="city" name="city" value={form.city} onChange={handleField} />
              {errors.city && <p role="alert" className="text-[12.5px] text-destructive">{errors.city}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="district">District</Label>
              <Input id="district" name="district" value={form.district} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="state">State *</Label>
              <Input id="state" name="state" value={form.state} onChange={handleField} />
              {errors.state && <p role="alert" className="text-[12.5px] text-destructive">{errors.state}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pinCode">PIN Code *</Label>
              <Input id="pinCode" name="pinCode" inputMode="numeric" maxLength={6} value={form.pinCode} onChange={handleField} placeholder="560103" />
              {errors.pinCode && <p role="alert" className="text-[12.5px] text-destructive">{errors.pinCode}</p>}
            </div>
          </div>
        )}

        {/* STEP 4: PREVIOUS ACADEMIC INFORMATION */}
        {step === 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <p className="sm:col-span-2 text-[14px] text-muted-foreground">
              Leave fields blank if applying for first-time Nursery / entry-level admission.
            </p>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="previousSchoolName">Previous School Name</Label>
              <Input id="previousSchoolName" name="previousSchoolName" value={form.previousSchoolName} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousSchoolLocation">Previous School Location</Label>
              <Input id="previousSchoolLocation" name="previousSchoolLocation" value={form.previousSchoolLocation} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousClass">Previous Class</Label>
              <Input id="previousClass" name="previousClass" value={form.previousClass} onChange={handleField} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="previousBoard">Previous Academic Board</Label>
              <Input id="previousBoard" name="previousBoard" value={form.previousBoard} onChange={handleField} placeholder="e.g., CBSE, ICSE, State Board, IB" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="lastAcademicYear">Last Academic Year</Label>
              <Input id="lastAcademicYear" name="lastAcademicYear" value={form.lastAcademicYear} onChange={handleField} placeholder="e.g., 2026–27" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <Label htmlFor="reasonForLeaving">Reason for Leaving (optional)</Label>
              <Textarea id="reasonForLeaving" name="reasonForLeaving" value={form.reasonForLeaving} onChange={handleField} />
            </div>
          </div>
        )}

        {/* STEP 5: DOCUMENT UPLOAD */}
        {step === 5 && (
          <div className="flex flex-col gap-4">
            <p className="text-[14px] text-muted-foreground">
              Accepted formats: <strong className="text-ink">{ADMISSIONS_CONFIG.acceptedExtensionsLabel}</strong>. File contents are validated locally and will upload once the backend storage endpoint is connected.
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
                        {errors[doc.key] && (
                          <span role="alert" className="text-[12.5px] text-destructive">
                            {errors[doc.key]}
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

        {/* STEP 6: REVIEW AND DECLARATION */}
        {step === 6 && (
          <div className="flex flex-col gap-6">
            {submitNotice && (
              <div
                role="status"
                className="rounded-card border border-amber-300 bg-amber-50 p-4 text-[14px] leading-[1.6] text-amber-950 flex items-start gap-3"
              >
                <AlertCircleIcon className="size-5 shrink-0 mt-0.5 text-amber-700" />
                <span>{submitNotice}</span>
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
                <p className="text-[14px] text-ink"><strong>Name:</strong> {form.studentFullName || "—"}</p>
                <p className="text-[14px] text-ink"><strong>DOB / Gender:</strong> {form.dateOfBirth || "—"} · {form.gender || "—"}</p>
                <p className="text-[14px] text-ink"><strong>Class:</strong> {form.applyingClass} ({form.academicYear})</p>
              </div>

              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Parent / Guardian</h3>
                  <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink"><strong>Father:</strong> {form.fatherName || "—"} ({form.fatherMobile || "—"})</p>
                <p className="text-[14px] text-ink"><strong>Mother:</strong> {form.motherName || "—"} ({form.motherMobile || "—"})</p>
              </div>

              <div className="rounded-card border border-line bg-mist/60 p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-bold text-dark">Contact &amp; Address</h3>
                  <button type="button" onClick={() => setStep(3)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer">
                    <PencilIcon className="size-3" /> Edit
                  </button>
                </div>
                <p className="text-[14px] text-ink"><strong>Phone / Email:</strong> {form.primaryPhone || "—"} · {form.email || "—"}</p>
                <p className="text-[14px] text-ink">{[form.houseName, form.street, form.city, form.state, form.pinCode].filter(Boolean).join(", ") || "—"}</p>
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
                  Previous School: {form.previousSchoolName || "Not provided"}
                </p>
              </div>
            </div>

            <div className="rounded-card border border-line p-5 flex flex-col gap-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="declarationAccepted"
                  checked={form.declarationAccepted}
                  onChange={handleField}
                  className="mt-1 size-4 rounded border-input text-primary focus:ring-primary"
                />
                <span className="text-[14px] leading-[1.6] text-ink">
                  I confirm that the information provided in this application is accurate and complete to the best of my knowledge.
                </span>
              </label>
              {errors.declarationAccepted && (
                <p role="alert" className="text-[12.5px] font-medium text-destructive">
                  {errors.declarationAccepted}
                </p>
              )}
              <p className="text-[12.5px] text-muted-foreground">
                Privacy notice: Information entered here is used solely for admission review and communication with the parent or guardian.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div>
            {step > 1 && (
              <Button type="button" variant="outline" size="lg" onClick={handleBack} className="h-11 px-5">
                <ArrowLeftIcon className="size-4" />
                <span>Back</span>
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {step < 6 ? (
              <Button type="button" variant="default" size="lg" onClick={handleNext} className="h-11 px-6">
                <span>Save &amp; Continue</span>
                <ArrowRightIcon className="size-4" />
              </Button>
            ) : (
              <Button type="submit" variant="accent" size="lg" disabled={submitting} className="h-11 px-7">
                {submitting && <Loader2Icon className="size-4 animate-spin" />}
                <span>Submit Application</span>
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
