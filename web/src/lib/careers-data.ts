export type JobDepartment = "All" | "Teaching" | "Sports" | "Administration";

export interface CareerBenefit {
  id: string;
  title: string;
  description: string;
  icon: "school" | "leadership" | "classroom" | "pay" | "campus";
}

export interface OpenPosition {
  id: string;
  title: string;
  team: string;
  department: Exclude<JobDepartment, "All">;
  experience: string;
}

export interface HiringStep {
  step: number;
  title: string;
  description: string;
  highlight?: boolean;
}

export const JOB_DEPARTMENTS: JobDepartment[] = [
  "All",
  "Teaching",
  "Sports",
  "Administration",
];

export const WHY_WORK_WITH_US: CareerBenefit[] = [
  {
    id: "professional-dev",
    title: "Professional development",
    description: "Sponsored workshops, curriculum training, and peer mentoring.",
    icon: "school",
  },
  {
    id: "supportive-leadership",
    title: "Supportive leadership",
    description: "Collaborative academic heads who trust and back teachers.",
    icon: "leadership",
  },
  {
    id: "modern-classrooms",
    title: "Modern classrooms",
    description: "Interactive boards, well-stocked labs, and digital tools.",
    icon: "classroom",
  },
  {
    id: "fair-pay",
    title: "Fair pay",
    description: "Competitive salaries, timely appraisals, and annual bonuses.",
    icon: "pay",
  },
  {
    id: "happy-campus",
    title: "A happy campus",
    description: "Warm, respectful culture with balanced teaching hours.",
    icon: "campus",
  },
];

export const OPEN_POSITIONS: OpenPosition[] = [
  {
    id: "primary-teacher",
    title: "Primary teacher",
    team: "Primary School",
    department: "Teaching",
    experience: "2–5 years",
  },
  {
    id: "math-teacher-secondary",
    title: "Mathematics teacher (secondary)",
    team: "Secondary School",
    department: "Teaching",
    experience: "3–6 years",
  },
  {
    id: "science-teacher",
    title: "Science teacher",
    team: "Middle & Secondary",
    department: "Teaching",
    experience: "2–5 years",
  },
  {
    id: "cs-teacher",
    title: "Computer science teacher",
    team: "STEM & Coding",
    department: "Teaching",
    experience: "2–4 years",
  },
  {
    id: "pe-teacher",
    title: "PE teacher",
    team: "Sports & Athletics",
    department: "Sports",
    experience: "2–5 years",
  },
  {
    id: "admissions-counsellor",
    title: "Admissions counsellor",
    team: "Admissions Office",
    department: "Administration",
    experience: "2–4 years",
  },
  {
    id: "office-administrator",
    title: "Office administrator",
    team: "Administration",
    department: "Administration",
    experience: "3–5 years",
  },
];

export const HIRING_STEPS: HiringStep[] = [
  {
    step: 1,
    title: "Apply",
    description: "Submit your application and resume using the form below.",
  },
  {
    step: 2,
    title: "Screening",
    description: "Our HR and academic team reviews your profile within 5 days.",
  },
  {
    step: 3,
    title: "Demo class or interview",
    description:
      "A short classroom demonstration and conversation with school leadership.",
  },
  {
    step: 4,
    title: "Offer",
    description:
      "Formal offer letter, onboarding orientation, and campus welcome.",
    highlight: true,
  },
];

export const STAFF_BENEFITS: string[] = [
  "Comprehensive health & family insurance",
  "Tuition concession for staff children",
  "Paid professional training & summer break",
  "On-campus meals & transport allowance",
];
