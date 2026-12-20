import { z } from "zod";

export const PHONE_REGEX = /^[+\d\s-]{8,15}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PIN_CODE_REGEX = /^\d{6}$/;
export const DATE_ISO_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_HHMM_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;
export const ACADEMIC_YEAR_REGEX = /^\d{4}[–-]\d{2}$/;

export function last10Digits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function normalizePhone(phone: string): string {
  return phone.trim().replace(/\s+/g, " ");
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidCalendarDate(value: string): boolean {
  if (!DATE_ISO_REGEX.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function parseIsoDateUtc(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function getTodayUtcDate(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function isDateWithinRangeFromToday(
  value: string,
  maxDaysAhead: number
): boolean {
  if (!isValidCalendarDate(value)) return false;
  const target = parseIsoDateUtc(value).getTime();
  const today = getTodayUtcDate().getTime();
  const maxDate = today + maxDaysAhead * 24 * 60 * 60 * 1000;
  return target >= today && target <= maxDate;
}

export function getAgeInYears(dobIso: string): number {
  const [y, m, d] = dobIso.split("-").map(Number);
  const now = new Date();
  let age = now.getUTCFullYear() - y;
  const monthDiff = now.getUTCMonth() - (m - 1);
  if (monthDiff < 0 || (monthDiff === 0 && now.getUTCDate() < d)) {
    age -= 1;
  }
  return age;
}

export const requiredString = (label: string, max: number) =>
  z
    .string({ message: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be at most ${max} characters.`);

export const optionalTrimmedString = (max: number, label = "This field") =>
  z
    .string()
    .trim()
    .max(max, `${label} must be at most ${max} characters.`)
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined));

export const requiredPhone = (label = "Phone number") =>
  z
    .string({ message: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .regex(PHONE_REGEX, "Enter a valid mobile number.");

export const optionalPhone = () =>
  z
    .string()
    .trim()
    .refine(
      (val) => val.length === 0 || PHONE_REGEX.test(val),
      "Enter a valid contact number."
    )
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined));

export const requiredEmail = () =>
  z
    .string({ message: "Email address is required." })
    .trim()
    .min(1, "Email address is required.")
    .max(254, "Email address is too long.")
    .regex(EMAIL_REGEX, "Enter a valid email address.");

export const optionalEmail = () =>
  z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .refine(
      (val) => val.length === 0 || EMAIL_REGEX.test(val),
      "Enter a valid email address."
    )
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined));

export const futureOrTodayDateSchema = (label: string, maxDaysAhead = 120) =>
  z
    .string({ message: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .refine(isValidCalendarDate, "Enter a valid date in YYYY-MM-DD format.")
    .refine(
      (val) => isDateWithinRangeFromToday(val, maxDaysAhead),
      `Date must be today or within the next ${maxDaysAhead} days.`
    );
