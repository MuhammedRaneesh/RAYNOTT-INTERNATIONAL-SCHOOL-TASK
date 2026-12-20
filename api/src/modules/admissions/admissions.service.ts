import crypto from "node:crypto";
import { AppError } from "../../middleware/errorHandler.js";
import { generateAdmissionReference } from "../../shared/services/numbering.service.js";
import {
  last10Digits,
  normalizeEmail,
  parseIsoDateUtc,
} from "../../shared/validation/common.js";
import {
  DUPLICATE_APPLICATION_MESSAGE,
  STATUS_NEXT_STEPS,
  type ApplicationStatusKey,
} from "./admissions.constants.js";
import { ApplicationModel, type ApplicationDocument } from "./admissions.schema.js";
import type {
  ApplicationBodyInput,
  ApplicationSubmitResponseData,
  StatusLookupInput,
  StatusLookupResponseData,
  VerifiedUploadFile,
} from "./admissions.types.js";
import {
  moveFilesToApplicationDir,
  removeDirQuietly,
  removeFilesQuietly,
} from "./admissions.upload.js";

function computeDedupeKey(input: ApplicationBodyInput): string {
  const raw = [
    input.studentFullName.trim().toLowerCase(),
    input.dateOfBirth.trim(),
    last10Digits(input.primaryPhone),
    input.academicYear.trim(),
  ].join("|");
  return crypto.createHash("sha256").update(raw).digest("hex");
}

async function onApplicationSubmitted(
  _application: ApplicationDocument
): Promise<void> {
  // TODO: Send acknowledgement email / notification when email service is added.
}

export async function submitApplication(
  input: ApplicationBodyInput,
  files: VerifiedUploadFile[]
): Promise<ApplicationSubmitResponseData> {
  const dedupeKey = computeDedupeKey(input);
  const existing = await ApplicationModel.findOne({
    dedupeKey,
    deletedAt: null,
  })
    .select("_id")
    .lean();

  if (existing) {
    await removeFilesQuietly(files.map((f) => f.tempPath));
    throw new AppError(DUPLICATE_APPLICATION_MESSAGE, 409);
  }

  const referenceNumber = await generateAdmissionReference(input.academicYear);
  const { dirPath, stored } = await moveFilesToApplicationDir(
    referenceNumber,
    files
  );

  const normalizedEmail = normalizeEmail(input.email);
  const contactPhones = Array.from(
    new Set(
      [
        last10Digits(input.primaryPhone),
        last10Digits(input.fatherMobile),
        last10Digits(input.motherMobile),
      ].filter((p) => p.length > 0)
    )
  );
  const now = new Date();

  try {
    const application = await ApplicationModel.create({
      referenceNumber,
      academicYear: input.academicYear,
      status: "submitted",
      statusHistory: [
        {
          status: "submitted",
          changedAt: now,
        },
      ],
      student: {
        fullName: input.studentFullName,
        dateOfBirth: parseIsoDateUtc(input.dateOfBirth),
        gender: input.gender,
        nationality: input.nationality,
        bloodGroup: input.bloodGroup,
        applyingClass: input.applyingClass,
      },
      father: {
        name: input.fatherName,
        occupation: input.fatherOccupation,
        mobile: input.fatherMobile,
      },
      mother: {
        name: input.motherName,
        occupation: input.motherOccupation,
        mobile: input.motherMobile,
      },
      guardian: {
        name: input.guardianName,
        relationship: input.guardianRelationship,
      },
      contact: {
        primaryPhone: input.primaryPhone,
        altPhone: input.altPhone,
        email: normalizedEmail,
        address: {
          houseName: input.houseName,
          street: input.street,
          city: input.city,
          district: input.district,
          state: input.state,
          pinCode: input.pinCode,
        },
      },
      previousAcademics: {
        schoolName: input.previousSchoolName,
        location: input.previousSchoolLocation,
        className: input.previousClass,
        board: input.previousBoard,
        lastAcademicYear: input.lastAcademicYear,
        reasonForLeaving: input.reasonForLeaving,
      },
      documents: stored,
      declaration: {
        accepted: true,
        acceptedAt: now,
      },
      contactEmail: normalizedEmail,
      contactPhones,
      dedupeKey,
      deletedAt: null,
    });

    await onApplicationSubmitted(application);

    return {
      referenceNumber: application.referenceNumber,
      status: "submitted",
      submittedAt: application.createdAt.toISOString(),
    };
  } catch (error) {
    await removeDirQuietly(dirPath);
    if (
      error &&
      typeof error === "object" &&
      (error as { code?: number }).code === 11000
    ) {
      throw new AppError(DUPLICATE_APPLICATION_MESSAGE, 409);
    }
    throw error;
  }
}

export async function lookupApplicationStatus(
  input: StatusLookupInput
): Promise<StatusLookupResponseData> {
  const referenceNumber = input.referenceNumber.trim().toUpperCase();
  const contactRaw = input.contact.trim();
  const contactEmail = contactRaw.toLowerCase();
  const contactDigits = last10Digits(contactRaw);

  const application = await ApplicationModel.findOne({
    referenceNumber,
    deletedAt: null,
  }).lean();

  if (!application) {
    return { found: false };
  }

  const emailMatches = application.contactEmail === contactEmail;
  const phoneMatches =
    contactDigits.length === 10 &&
    application.contactPhones.includes(contactDigits);

  if (!emailMatches && !phoneMatches) {
    return { found: false };
  }

  const statusKey = application.status as ApplicationStatusKey;
  return {
    found: true,
    record: {
      referenceNumber: application.referenceNumber,
      applicantName: application.student.fullName,
      appliedClass: application.student.applyingClass,
      status: statusKey,
      lastUpdated: application.updatedAt.toISOString(),
      nextSteps: STATUS_NEXT_STEPS[statusKey],
    },
  };
}
