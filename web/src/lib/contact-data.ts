import { SCHOOL_INFO } from "@/lib/data";

export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31109.04395851469!2d77.66476226768079!3d12.931454119904219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1374db43855f%3A0x6d65a192d717e89b!2sBengaluru%2C%20Karnataka%20560103!5e0!3m2!1sen!2sin!4v1797752316696!5m2!1sen!2sin";

export const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=12.931454119904219,77.66476226768079";

export interface ContactDesk {
  id: "admissions" | "office" | "accounts";
  title: string;
  subtitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappHref?: string;
  whatsappLabel?: string;
  hours?: string;
  accent?: boolean;
}

export interface DirectionOption {
  id: "road" | "bus" | "rail";
  title: string;
  summary: string;
  detail: string;
}

export const CONTACT_DESKS: ContactDesk[] = [
  {
    id: "admissions",
    title: "Admissions",
    subtitle: "Enquiries, campus tours & applications",
    phone: SCHOOL_INFO.admissionsPhone,
    phoneHref: "tel:+918041238910",
    email: SCHOOL_INFO.email,
    whatsappHref: `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
      "Hello Raynott International School, I would like to enquire about admissions."
    )}`,
    whatsappLabel: "Chat on WhatsApp",
    accent: true,
  },
  {
    id: "office",
    title: "School office",
    subtitle: "General administration & reception",
    phone: SCHOOL_INFO.phone,
    phoneHref: "tel:+918041238900",
    email: "office@raynottschool.edu",
    hours: SCHOOL_INFO.officeHours,
  },
  {
    id: "accounts",
    title: "Accounts and fees",
    subtitle: "Fee schedules, receipts & transport billing",
    phone: "+91 80 4123 8920",
    phoneHref: "tel:+918041238920",
    email: "accounts@raynottschool.edu",
  },
];

export const CONTACT_SUBJECTS = [
  "Admissions",
  "Fees",
  "Transport",
  "Careers",
  "Other",
] as const;

export const QUICK_CONTACT_LINKS = [
  {
    label: "Explore admission procedure",
    href: "/admissions",
  },
  {
    label: "View fee payment options",
    href: "/parent-corner#fee-payment",
  },
  {
    label: "Transport & bus routes",
    href: "/parent-corner#ptm-booking",
  },
  {
    label: "Current teaching vacancies",
    href: "/careers",
  },
];

export const HOW_TO_REACH_US: DirectionOption[] = [
  {
    id: "road",
    title: "By road",
    summary: "Approach via Outer Ring Road / Horizon Avenue (placeholder).",
    detail:
      "Visitor parking is located near Gate 1. Update with exact landmark turnings once campus route details are confirmed.",
  },
  {
    id: "bus",
    title: "Nearest bus stop",
    summary: "Knowledge Park Bus Stop — approx. 400 m walk (placeholder).",
    detail:
      "Replace with the verified nearest BMTC/city bus stop name, route numbers, and walking distance.",
  },
  {
    id: "rail",
    title: "Nearest railway station",
    summary: "Bengaluru City / Baiyappanahalli Station — approx. 25–35 min drive (placeholder).",
    detail:
      "Update with the verified closest railway station or metro interchange and typical travel time.",
  },
];

export const VISIT_TIME_SLOTS = [
  "09:30 AM – 10:30 AM",
  "11:00 AM – 12:00 PM",
  "02:00 PM – 03:00 PM",
  "03:30 PM – 04:30 PM",
];
