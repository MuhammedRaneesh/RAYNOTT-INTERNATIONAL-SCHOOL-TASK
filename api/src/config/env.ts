import path from "node:path";

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const num = Number(raw);
  if (Number.isInteger(num) && num > 0) return num;
  return fallback;
}

export const getUploadDir = (): string => {
  const raw = process.env.UPLOAD_DIR?.trim() || "./uploads";
  return path.resolve(process.cwd(), raw);
};

export const getClientUrl = (): string => {
  return process.env.CLIENT_URL?.trim() || "http://localhost:3000";
};

export const getTrustProxy = (): boolean | number => {
  const raw = process.env.TRUST_PROXY?.trim().toLowerCase();
  if (!raw || raw === "false" || raw === "0") return false;
  if (raw === "true") return true;
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : false;
};

export const getRateLimitConfig = () => ({
  apply: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_APPLY_WINDOW_MS, 60 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_APPLY_MAX, 5),
  },
  enquiry: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_ENQUIRY_WINDOW_MS, 60 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_ENQUIRY_MAX, 20),
  },
  campusVisit: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_VISIT_WINDOW_MS, 60 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_VISIT_MAX, 20),
  },
  appointment: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_APPOINTMENT_WINDOW_MS, 60 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_APPOINTMENT_MAX, 20),
  },
  status: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_STATUS_WINDOW_MS, 15 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_STATUS_MAX, 10),
  },
});
