import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import type { ErrorRequestHandler, RequestHandler } from "express";
import multer from "multer";
import { getUploadDir } from "../../config/env.js";
import { AppError } from "../../middleware/errorHandler.js";
import {
  ALL_DOCUMENT_FIELDS,
  ALLOWED_MIME_TYPES,
  FILE_VALIDATION_MESSAGES,
  MIME_TO_EXTENSION,
  REQUIRED_DOCUMENT_FIELDS,
  UPLOAD_LIMITS,
  type AllowedMimeType,
  type DocumentFieldKey,
} from "./admissions.constants.js";
import type { StoredDocument, VerifiedUploadFile } from "./admissions.types.js";

declare global {
  namespace Express {
    interface Request {
      verifiedFiles?: VerifiedUploadFile[];
    }
  }
}

export function getTempUploadDir(): string {
  return path.join(getUploadDir(), "tmp");
}

export function assertPathInsideDir(targetPath: string, baseDir: string): void {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  const withSep = resolvedBase.endsWith(path.sep)
    ? resolvedBase
    : `${resolvedBase}${path.sep}`;
  if (resolvedTarget !== resolvedBase && !resolvedTarget.startsWith(withSep)) {
    throw new AppError("Invalid file path.", 400);
  }
}

function detectMimeFromMagicBytes(header: Buffer): AllowedMimeType | null {
  if (
    header.length >= 3 &&
    header[0] === 0xff &&
    header[1] === 0xd8 &&
    header[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    header.length >= 8 &&
    header[0] === 0x89 &&
    header[1] === 0x50 &&
    header[2] === 0x4e &&
    header[3] === 0x47 &&
    header[4] === 0x0d &&
    header[5] === 0x0a &&
    header[6] === 0x1a &&
    header[7] === 0x0a
  ) {
    return "image/png";
  }

  if (
    header.length >= 5 &&
    header.subarray(0, 5).toString("ascii") === "%PDF-"
  ) {
    return "application/pdf";
  }

  return null;
}

async function readMagicHeader(filePath: string): Promise<Buffer> {
  const handle = await fsp.open(filePath, "r");
  try {
    const buffer = Buffer.alloc(16);
    const { bytesRead } = await handle.read(buffer, 0, 16, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

function getRequestFiles(req: Express.Request): Express.Multer.File[] {
  if (!req.files) return [];
  if (Array.isArray(req.files)) return req.files;
  return Object.values(req.files).flat();
}

export async function removeFilesQuietly(paths: string[]): Promise<void> {
  await Promise.all(
    paths.map(async (filePath) => {
      try {
        await fsp.unlink(filePath);
      } catch {
        // File may already be deleted or moved
      }
    })
  );
}

export async function removeDirQuietly(dirPath: string): Promise<void> {
  try {
    assertPathInsideDir(dirPath, getUploadDir());
    await fsp.rm(dirPath, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
}

export async function cleanupStaleTempUploads(): Promise<void> {
  const tmpDir = getTempUploadDir();
  try {
    await fsp.mkdir(tmpDir, { recursive: true });
    const entries = await fsp.readdir(tmpDir, { withFileTypes: true });
    const cutoff = Date.now() - UPLOAD_LIMITS.staleTempMaxAgeMs;

    await Promise.all(
      entries.map(async (entry) => {
        if (!entry.isFile()) return;
        const fullPath = path.join(tmpDir, entry.name);
        try {
          const stat = await fsp.stat(fullPath);
          if (stat.mtimeMs < cutoff) {
            await fsp.unlink(fullPath);
          }
        } catch {
          // Ignore individual file errors
        }
      })
    );
  } catch {
    // Ignore startup temp dir cleanup issues
  }
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const tmpDir = getTempUploadDir();
    fs.mkdirSync(tmpDir, { recursive: true });
    cb(null, tmpDir);
  },
  filename: (_req, _file, cb) => {
    cb(null, `${crypto.randomUUID()}.tmp`);
  },
});

const uploadMiddleware = multer({
  storage,
  limits: {
    files: UPLOAD_LIMITS.maxFiles,
    fileSize: UPLOAD_LIMITS.maxFileSizeBytes,
    fields: UPLOAD_LIMITS.maxFields,
    fieldSize: UPLOAD_LIMITS.maxFieldSizeBytes,
  },
  fileFilter: (_req, file, cb) => {
    if (!(ALL_DOCUMENT_FIELDS as readonly string[]).includes(file.fieldname)) {
      cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname));
      return;
    }

    if (!(ALLOWED_MIME_TYPES as readonly string[]).includes(file.mimetype)) {
      cb(
        new AppError("Validation failed.", 400, true, {
          [file.fieldname]: FILE_VALIDATION_MESSAGES.invalidType,
        })
      );
      return;
    }

    cb(null, true);
  },
});

const fieldConfigs = ALL_DOCUMENT_FIELDS.map((name) => ({ name, maxCount: 1 }));

export const uploadApplicationFiles: RequestHandler = uploadMiddleware.fields(
  fieldConfigs
);

export const validateApplicationFiles: RequestHandler = (req, _res, next) => {
  void (async () => {
    const rawFiles = getRequestFiles(req);
    const byField = new Map<string, Express.Multer.File>();
    for (const file of rawFiles) {
      byField.set(file.fieldname, file);
    }

    const errors: Record<string, string> = {};
    const verified: VerifiedUploadFile[] = [];

    for (const field of REQUIRED_DOCUMENT_FIELDS) {
      if (!byField.has(field)) {
        errors[field] = FILE_VALIDATION_MESSAGES.required;
      }
    }

    for (const [fieldName, file] of byField.entries()) {
      if (file.size > UPLOAD_LIMITS.maxFileSizeBytes) {
        errors[fieldName] = FILE_VALIDATION_MESSAGES.tooLarge;
        continue;
      }

      const header = await readMagicHeader(file.path);
      const detectedMime = detectMimeFromMagicBytes(header);
      if (!detectedMime) {
        errors[fieldName] = FILE_VALIDATION_MESSAGES.invalidType;
        continue;
      }

      verified.push({
        field: fieldName as DocumentFieldKey,
        originalName: path.basename(file.originalname).slice(0, 200),
        tempPath: file.path,
        mimeType: detectedMime,
        extension: MIME_TO_EXTENSION[detectedMime],
        sizeBytes: file.size,
      });
    }

    if (Object.keys(errors).length > 0) {
      next(new AppError("Validation failed.", 400, true, errors));
      return;
    }

    req.verifiedFiles = verified;
    next();
  })().catch(next);
};

export const cleanupUploadsOnError: ErrorRequestHandler = (
  err,
  req,
  _res,
  next
) => {
  const paths = getRequestFiles(req).map((f) => f.path);
  void removeFilesQuietly(paths).finally(() => {
    next(err);
  });
};

export async function moveFilesToApplicationDir(
  referenceNumber: string,
  files: VerifiedUploadFile[]
): Promise<{ dirPath: string; stored: StoredDocument[] }> {
  const uploadRoot = getUploadDir();
  const dirPath = path.join(uploadRoot, "admissions", referenceNumber);
  assertPathInsideDir(dirPath, uploadRoot);
  await fsp.mkdir(dirPath, { recursive: true });

  const stored: StoredDocument[] = [];

  for (const file of files) {
    const storedName = `${file.field}-${crypto.randomUUID()}${file.extension}`;
    const targetPath = path.join(dirPath, storedName);
    assertPathInsideDir(targetPath, uploadRoot);

    try {
      await fsp.rename(file.tempPath, targetPath);
    } catch {
      await fsp.copyFile(file.tempPath, targetPath);
      await fsp.unlink(file.tempPath);
    }

    const relativePath = path
      .relative(uploadRoot, targetPath)
      .replace(/\\/g, "/");

    stored.push({
      field: file.field,
      originalName: file.originalName,
      storedName,
      relativePath,
      mimeType: file.mimeType,
      sizeBytes: file.sizeBytes,
      uploadedAt: new Date(),
    });
  }

  return { dirPath, stored };
}
