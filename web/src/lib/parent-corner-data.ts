export interface ParentCircular {
  id: string;
  title: string;
  date: string;
  summary: string;
}

export interface PtmDate {
  id: string;
  date: string;
  time: string;
  stages: string;
}

export interface ParentGuideline {
  id: string;
  title: string;
  description: string;
  icon: "gavel" | "uniform" | "forum" | "shield";
}

export interface ParentFaq {
  id: string;
  question: string;
  answer: string;
}

export const PARENT_CIRCULARS: ParentCircular[] = [
  {
    id: "winter-vacation-schedule",
    title: "Winter Vacation & Reopening Schedule",
    date: "December 15, 2026",
    summary:
      "Holiday dates, January reopening schedule, and administrative office timings during winter break.",
  },
  {
    id: "annual-day-guidelines",
    title: "Annual Day Parent Reporting Guidelines",
    date: "December 10, 2026",
    summary:
      "Gate opening times, seating guidance, student green-room reporting hours, and campus parking.",
  },
  {
    id: "term-2-ptm-circular",
    title: "Term 2 Assessment & PTM Circular",
    date: "December 02, 2026",
    summary:
      "Overview of term assessments, report card release dates, and parent-teacher meeting slots.",
  },
];

export const PTM_DATES: PtmDate[] = [
  {
    id: "ptm-dec",
    date: "Saturday, Dec 20, 2026",
    time: "9:00 AM – 1:30 PM",
    stages: "Pre-Primary & Primary",
  },
  {
    id: "ptm-jan",
    date: "Saturday, Jan 16, 2027",
    time: "9:00 AM – 2:00 PM",
    stages: "Middle & Senior",
  },
];

export const PTM_TIME_SLOTS = [
  "09:30 AM – 10:00 AM",
  "10:30 AM – 11:00 AM",
  "11:30 AM – 12:00 PM",
  "12:30 PM – 01:00 PM",
];

export const TRANSPORT_HIGHLIGHTS = [
  "18 routes covering North, East, and Central Bengaluru",
  "Live arrival alerts and RFID boarding notifications",
  "Transport desk: +91 80 4123 8945 (7:00 AM – 5:00 PM)",
];

export const PARENT_GUIDELINES: ParentGuideline[] = [
  {
    id: "school-rules",
    title: "School rules",
    description:
      "Punctual arrival by 8:15 AM, 85% minimum attendance, and campus ID badge compliance.",
    icon: "gavel",
  },
  {
    id: "uniform-policy",
    title: "Uniform policy",
    description:
      "Neat formal uniform Monday–Thursday and house sports kit on designated PE days.",
    icon: "uniform",
  },
  {
    id: "communication-policy",
    title: "Communication policy",
    description:
      "Official circulars via Parent Portal; teacher messages answered within 24 working hours.",
    icon: "forum",
  },
  {
    id: "anti-bullying-policy",
    title: "Anti-bullying policy",
    description:
      "Zero-tolerance policy supported by school counsellors and peer care teams.",
    icon: "shield",
  },
];

export const FEEDBACK_TOPICS = [
  "Academics & Learning",
  "Transport & Routes",
  "Fees & Administration",
  "Campus Safety & Facilities",
  "General Feedback",
];

export const PARENT_FAQS: ParentFaq[] = [
  {
    id: "reset-password",
    question: "How do I reset my Parent Portal password?",
    answer:
      'Click "Forgot Password" on the Parent Login screen and enter your registered mobile number or email to receive an OTP reset link.',
  },
  {
    id: "report-absence",
    question: "How do I apply for leave or report an absence?",
    answer:
      'Submit a leave note under "View attendance" in the Parent Portal before 8:30 AM, or message the class teacher via the portal diary.',
  },
  {
    id: "change-bus-stop",
    question: "Can I change my child's bus stop mid-term?",
    answer:
      "Yes. Submit a route change request through the Transport Desk at least 5 working days in advance for seat and stop verification.",
  },
  {
    id: "report-cards",
    question: "When are term report cards published?",
    answer:
      "Digital report cards are released in the Parent Portal two days before each end-of-term Parent-Teacher Meeting.",
  },
];
