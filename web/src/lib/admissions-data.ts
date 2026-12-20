export const ADMISSIONS_CONFIG = {
  academicYear: "2027–28",
  statusLabel: "Admissions Open 2027–28",
  availabilityNote: "Admissions Open for Selected Classes",
  onlineApplicationNote: "Online Application Available",
  prospectusAvailable: false,
  feePdfAvailable: false,
  maxUploadSizeMb: 5,
  acceptedFileTypes: ["image/jpeg", "image/png", "application/pdf"],
  acceptedExtensionsLabel: "JPG, PNG, or PDF (max 5 MB each)",
};

export const ADMISSIONS_SUBNAV = [
  { label: "Overview", href: "/admissions" },
  { label: "Procedure", href: "/admissions/procedure" },
  { label: "Eligibility", href: "/admissions/eligibility" },
  { label: "Age Criteria", href: "/admissions/age-criteria" },
  { label: "Class-wise", href: "/admissions/classes" },
  { label: "Documents", href: "/admissions/documents" },
  { label: "Fee Structure", href: "/admissions/fees" },
  { label: "Prospectus", href: "/admissions/prospectus" },
  { label: "Apply Online", href: "/admissions/apply" },
  { label: "Track Status", href: "/admissions/status" },
  { label: "FAQs", href: "/admissions/faqs" },
  { label: "Campus Visit", href: "/admissions/visit" },
  { label: "Helpdesk", href: "/admissions/helpdesk" },
];

export const ADMISSIONS_SLUGS = [
  "procedure",
  "eligibility",
  "age-criteria",
  "classes",
  "documents",
  "fees",
  "prospectus",
  "enquiry",
  "faqs",
  "visit",
  "appointment",
  "helpdesk",
] as const;

export type AdmissionsSlug = (typeof ADMISSIONS_SLUGS)[number];

export const ADMISSION_PROCEDURE_STEPS = [
  {
    step: 1,
    title: "Submit an Enquiry",
    description: "Contact our admissions team and express your interest.",
    icon: "message-square" as const,
  },
  {
    step: 2,
    title: "Explore the School",
    description:
      "Learn about our academic programmes, facilities, and learning environment.",
    icon: "compass" as const,
  },
  {
    step: 3,
    title: "Complete the Application",
    description:
      "Fill out the online admission application with accurate student and parent information.",
    icon: "file-pen" as const,
  },
  {
    step: 4,
    title: "Submit Required Documents",
    description: "Upload the necessary documents for application verification.",
    icon: "upload" as const,
  },
  {
    step: 5,
    title: "Interaction / Assessment",
    description:
      "Attend an interaction or assessment if required for the selected class.",
    icon: "users" as const,
  },
  {
    step: 6,
    title: "Admission Review",
    description:
      "The admissions team reviews the application and communicates the decision.",
    icon: "clipboard-check" as const,
  },
  {
    step: 7,
    title: "Confirm Admission",
    description:
      "Complete the required formalities and fee payment to confirm the admission.",
    icon: "check-circle" as const,
  },
];

export const ELIGIBILITY_CRITERIA = [
  {
    title: "General admission requirements",
    description:
      "Admission is open to eligible students subject to seat availability, completion of the application form, and verification of required documents.",
    note: "Editable policy placeholder — confirm final criteria with school management.",
  },
  {
    title: "Previous academic records",
    description:
      "Where applicable, applicants moving from another school may be asked to submit recent progress reports and a transfer certificate.",
    note: "Applicable for classes beyond entry-level Pre-Primary.",
  },
  {
    title: "Class-specific eligibility",
    description:
      "Specific grade placement and subject stream readiness (such as Senior Secondary options) follow the school's confirmed admission policy.",
    note: "Contact the admissions office to confirm class availability.",
  },
  {
    title: "Interaction or assessment",
    description:
      "Depending on the selected class, the school may schedule a friendly student interaction or readiness assessment to understand learning needs.",
    note: "Format and schedule are shared directly by the admissions team.",
  },
];

export const AGE_CRITERIA_ROWS = [
  { className: "Nursery", minAge: "To be confirmed", maxAge: "To be confirmed" },
  { className: "LKG", minAge: "To be confirmed", maxAge: "To be confirmed" },
  { className: "UKG", minAge: "To be confirmed", maxAge: "To be confirmed" },
  { className: "Grade 1", minAge: "To be confirmed", maxAge: "To be confirmed" },
  {
    className: "Grade 2–12",
    minAge: "As per school policy",
    maxAge: "As per school policy",
  },
];

export const CLASS_WISE_STAGES = [
  {
    id: "pre-primary",
    name: "Pre-Primary",
    classes: "Nursery, LKG, UKG",
    availability: "Confirm availability",
    description:
      "Focus on foundational learning, creativity, communication, and exploration.",
    detailsHref: "/academics/pre-primary",
  },
  {
    id: "primary",
    name: "Primary School",
    classes: "Grades 1–5",
    availability: "Confirm availability",
    description:
      "Focus on foundational academic skills, curiosity, and independent learning.",
    detailsHref: "/academics/primary",
  },
  {
    id: "middle",
    name: "Middle School",
    classes: "Grades 6–8",
    availability: "Confirm availability",
    description:
      "Focus on critical thinking, collaboration, and deeper subject understanding.",
    detailsHref: "/academics/middle",
  },
  {
    id: "secondary",
    name: "Secondary School",
    classes: "Grades 9–10",
    availability: "Confirm availability",
    description:
      "Focus on academic development, subject knowledge, and examination preparation.",
    detailsHref: "/academics/secondary",
  },
  {
    id: "senior-secondary",
    name: "Senior Secondary",
    classes: "Grades 11–12",
    availability: "Confirm stream availability",
    description:
      "Focus on advanced learning and future academic or career preparation.",
    detailsHref: "/academics/senior-secondary",
  },
];

export const REQUIRED_DOCUMENTS = [
  "Student's birth certificate.",
  "Recent passport-size photographs.",
  "Previous school's transfer certificate, if applicable.",
  "Previous academic records, if applicable.",
  "Parent or guardian identity proof.",
  "Residential address proof.",
  "Other documents requested by the school.",
];

export const FEE_CATEGORIES = [
  { category: "Admission Fee", note: "One-time fee payable upon admission confirmation." },
  { category: "Tuition Fee", note: "Recurring academic tuition fee per term or schedule." },
  { category: "Annual Charges", note: "Annual school facility, activity, and resource charges." },
  { category: "Examination Charges", note: "Applicable assessment and board examination charges." },
  { category: "Transportation Fee", note: "Optional route-based school transport charges." },
  { category: "Other Applicable Charges", note: "Uniforms, books, optional trips, or special clubs." },
];

export const ADMISSION_FAQS = [
  {
    question: "When do admissions open?",
    answer:
      "Admissions for the proposed academic year 2027–28 are currently open for selected classes. Please contact the admissions office to confirm exact dates and deadlines.",
  },
  {
    question: "How can I apply for admission?",
    answer:
      "You can begin by submitting an online enquiry, exploring the school, and completing the multi-step online admission application with the required documents.",
  },
  {
    question: "Can I apply online?",
    answer:
      "Yes. Our online admission application interface lets you complete student, parent, contact, previous school, and document details online.",
  },
  {
    question: "What documents are required?",
    answer:
      "Commonly requested items include a birth certificate, passport-size photographs, previous transfer certificate and academic records (if applicable), parent ID proof, and address proof.",
  },
  {
    question: "How can I check my application status?",
    answer:
      "Once backend tracking is connected, you can visit the Track Application Status page and enter your application reference number along with your registered phone number or email.",
  },
  {
    question: "Is there an admission assessment?",
    answer:
      "An interaction or readiness assessment may be scheduled depending on the class applied for. The admissions office will inform you directly if one is required.",
  },
  {
    question: "Can I visit the school before applying?",
    answer:
      "Yes. Parents and guardians can request a campus visit or schedule an admissions team appointment to explore classrooms, facilities, and programmes before applying.",
  },
  {
    question: "How can I obtain the school prospectus?",
    answer:
      "The digital prospectus will be available for download once uploaded by the school. You can also request a physical copy from the admissions helpdesk.",
  },
  {
    question: "How can I get information about the fee structure?",
    answer:
      "Please contact the admissions office directly for the latest confirmed fee details, payment schedules, and optional transport charges.",
  },
  {
    question: "How can I contact the admissions office?",
    answer:
      "You can reach the admissions helpdesk by phone, email, WhatsApp, or in person during office working hours. All contact options are listed in the Admission Helpdesk section.",
  },
];

export const APPLICATION_CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

export const VISIT_TIME_SLOTS = [
  "9:30 AM – 10:30 AM",
  "11:00 AM – 12:00 PM",
  "2:00 PM – 3:00 PM",
  "3:30 PM – 4:15 PM",
];

export const APPOINTMENT_PURPOSES = [
  "Academic Programmes Discussion",
  "Eligibility & Class Placement",
  "Fee Structure & Scholarships",
  "Campus Transport & Facilities",
  "Senior Secondary Stream Guidance",
  "General Admission Enquiry",
];

export const APPLICATION_STATUS_STATES = [
  {
    key: "submitted",
    label: "Application Submitted",
    badgeClass: "bg-sky text-dark",
    nextSteps: "Your application has been received and queued for initial verification.",
  },
  {
    key: "under-review",
    label: "Under Review",
    badgeClass: "bg-primary/15 text-primary",
    nextSteps: "The admissions committee is reviewing your student details and records.",
  },
  {
    key: "documents-required",
    label: "Documents Required",
    badgeClass: "bg-amber-100 text-amber-900",
    nextSteps: "Please upload or share the missing verification documents requested by the office.",
  },
  {
    key: "interaction-scheduled",
    label: "Interaction Scheduled",
    badgeClass: "bg-primary text-white",
    nextSteps: "Check your registered email/SMS for the date and time of the student interaction.",
  },
  {
    key: "approved",
    label: "Approved",
    badgeClass: "bg-green-100 text-green-900",
    nextSteps: "Complete admission formalities and fee payment to confirm the seat.",
  },
  {
    key: "waitlisted",
    label: "Waitlisted",
    badgeClass: "bg-mist text-ink border-line",
    nextSteps: "The application is on the waitlist; the office will notify you if a seat opens.",
  },
  {
    key: "not-selected",
    label: "Not Selected",
    badgeClass: "bg-red-100 text-red-900",
    nextSteps: "Thank you for applying. Contact the admissions office for future cycles.",
  },
] as const;

export type ApplicationStatusKey = (typeof APPLICATION_STATUS_STATES)[number]["key"];
