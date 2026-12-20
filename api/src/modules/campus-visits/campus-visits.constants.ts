export const VISIT_TIME_SLOTS = [
  "9:30 AM – 10:30 AM",
  "11:00 AM – 12:00 PM",
  "2:00 PM – 3:00 PM",
  "3:30 PM – 4:15 PM",
] as const;

export type VisitTimeSlot = (typeof VISIT_TIME_SLOTS)[number];

export const CAMPUS_VISIT_STATUSES = [
  "requested",
  "confirmed",
  "cancelled",
] as const;

export type CampusVisitStatus = (typeof CAMPUS_VISIT_STATUSES)[number];
