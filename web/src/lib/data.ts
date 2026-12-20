export interface NavChild {
  label: string;
  href: string;
  description: string;
  meta?: string;
}

export interface MegaFeature {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface NavItem {
  label: string;
  href: string;
  megaTitle?: string;
  children?: NavChild[];
  secondaryChildren?: NavChild[];
  secondaryTitle?: string;
  feature?: MegaFeature;
}

export const SCHOOL_INFO = {
  name: "RAYNOTT INTERNATIONAL SCHOOL",
  shortName: "RAYNOTT",
  subtitle: "International School",
  tagline: "Inspiring Young Minds. Building Global Leaders.",
  heroQuote:
    "Where Knowledge Meets Innovation and Every Child Gets an Opportunity to Shine.",
  admissionSession: "2026–27",
  address: "142 Horizon Avenue, Knowledge Park, Bengaluru 560066",
  phone: "+91 80 4123 8900",
  admissionsPhone: "+91 80 4123 8910",
  whatsappNumber: "918041238900",
  email: "admissions@raynottschool.edu",
  officeHours: "Mon – Sat, 8:00 AM – 4:30 PM",
};

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    megaTitle: "Discover Raynott",
    children: [
      {
        label: "Our History & Vision",
        href: "/about/vision",
        description: "Our founding story and commitment to lifelong learners.",
      },
      {
        label: "Mission & Core Values",
        href: "/about/mission",
        description: "Integrity, curiosity, excellence, and inclusion.",
      },
      {
        label: "Chairman's Message",
        href: "/about/chairman",
        description: "Leadership perspective from Dr. Vikramaditya Sen.",
      },
      {
        label: "Principal's Message",
        href: "/about/principal",
        description: "A welcome note from Dr. Meera Deshmukh.",
      },
      {
        label: "Management Team",
        href: "/about/leadership",
        description: "Experienced educators guiding our academic standards.",
      },
      {
        label: "Achievements & Honors",
        href: "/about/achievements",
        description: "Board results, Olympiad medals, and sports trophies.",
      },
    ],
    feature: {
      eyebrow: "Established 2001",
      title: "Two decades of shaping confident global citizens",
      description:
        "Learn how our student-first philosophy combines academic rigor with warmth and character.",
      href: "/about/history",
      ctaLabel: "Read our story",
      image: "/images/welcome-library.jpg",
      imageAlt: "Raynott International School library",
    },
  },
  {
    label: "Academics",
    href: "/academics",
    megaTitle: "Academic Stages",
    children: [
      {
        label: "Pre-Primary Education",
        href: "/academics/pre-primary",
        meta: "Nursery – UKG",
        description: "Play-based Montessori discovery and early literacy.",
      },
      {
        label: "Primary Education",
        href: "/academics/primary",
        meta: "Grades 1 – 5",
        description: "Activity-led foundations in reading, maths, and science.",
      },
      {
        label: "Middle School",
        href: "/academics/middle",
        meta: "Grades 6 – 8",
        description: "Inquiry-driven learning, STEM labs, and robotics.",
      },
      {
        label: "Secondary Education",
        href: "/academics/secondary",
        meta: "Grades 9 – 10",
        description: "Focused board preparation and career exploration.",
      },
      {
        label: "Senior Secondary",
        href: "/academics/senior-secondary",
        meta: "Grades 11 – 12",
        description: "Science, Commerce & Humanities with exam coaching.",
      },
    ],
    secondaryTitle: "Academic Resources",
    secondaryChildren: [
      {
        label: "Curriculum & Syllabus",
        href: "/academics/curriculum",
        description: "Class-wise syllabus and subject-wise learning maps.",
      },
      {
        label: "Academic Calendar",
        href: "/academics/calendar",
        description: "Term schedules, exams, and school holidays.",
      },
      {
        label: "Digital Learning & ERP",
        href: "/academics/digital",
        description: "Homework, progress tracking, and assessments.",
      },
    ],
    feature: {
      eyebrow: "Future-Ready Learning",
      title: "Hands-on STEM, robotics, and personalised mentorship",
      description:
        "With an 18:1 student-teacher ratio, every learner receives remedial or advanced guidance.",
      href: "/academics",
      ctaLabel: "Explore academics",
      image: "/images/infra-stem-lab.jpg",
      imageAlt: "Students working in Raynott STEM and robotics lab",
    },
  },
  {
    label: "Admissions",
    href: "/admissions",
    megaTitle: "Joining Raynott",
    children: [
      {
        label: "Admission Procedure",
        href: "/admissions/procedure",
        description: "Step-by-step guide from enquiry to confirmation.",
      },
      {
        label: "Eligibility Criteria",
        href: "/admissions/eligibility",
        description: "General eligibility guidelines and policies.",
      },
      {
        label: "Age Criteria",
        href: "/admissions/age-criteria",
        description: "Age guidelines for Nursery through Grade 12.",
      },
      {
        label: "Class-wise Admissions",
        href: "/admissions/classes",
        description: "Explore Pre-Primary through Senior Secondary.",
      },
      {
        label: "Required Documents",
        href: "/admissions/documents",
        description: "Checklist of certificates for registration.",
      },
      {
        label: "Fee Structure",
        href: "/admissions/fees",
        description: "Fee categories and admissions desk details.",
      },
    ],
    secondaryTitle: "Actions & Support",
    secondaryChildren: [
      {
        label: "Online Admission Form",
        href: "/admissions/apply",
        description: "Complete the 6-step online application.",
      },
      {
        label: "Track Application Status",
        href: "/admissions/status",
        description: "Check updates with your reference number.",
      },
      {
        label: "Book a Campus Visit",
        href: "/admissions/visit",
        description: "Schedule a guided tour of the campus.",
      },
      {
        label: "Admission FAQs",
        href: "/admissions/faqs",
        description: "Answers to common parent questions.",
      },
    ],
    feature: {
      eyebrow: "Session 2027–28",
      title: "Admissions are open for selected classes",
      description:
        "Explore the admission process or start your child's online application today.",
      href: "/admissions/apply",
      ctaLabel: "Start online application",
      image: "/images/hero-campus.jpg",
      imageAlt: "Raynott International School campus courtyard",
    },
  },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Facilities", href: "/facilities" },
  { label: "Student Life", href: "/student-life" },
  { label: "Activities & Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "News & Updates", href: "/news" },
  { label: "Parent Corner", href: "/parent-corner" },
  { label: "Student Corner", href: "/student-corner" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export const LANGUAGES = [
  { code: "EN", label: "English" },
  { code: "HI", label: "हिन्दी" },
  { code: "KN", label: "ಕನ್ನಡ" },
  { code: "TA", label: "தமிழ்" },
  { code: "FR", label: "Français" },
];

export const SEARCHABLE_ITEMS = [
  ...MAIN_NAV_ITEMS.map((item) => ({
    title: item.label,
    category: "Page",
    href: item.href,
  })),
  { title: "Pay School Fees Online", category: "Quick Action", href: "/pay-fees" },
  { title: "Online Admission Application", category: "Quick Action", href: "/admissions/apply" },
  { title: "Fee Structure & Prospectus", category: "Admissions", href: "/admissions/fees" },
  { title: "Book a Campus Visit", category: "Admissions", href: "/admissions/visit" },
  { title: "Academic Calendar", category: "Academics", href: "/academics/calendar" },
  { title: "Parent Portal Login", category: "Login", href: "/login?role=parent" },
  { title: "Student Portal Login", category: "Login", href: "/login?role=student" },
  { title: "Staff Portal Login", category: "Login", href: "/login?role=staff" },
];

export const FOOTER_SCHOOL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Facilities", href: "/facilities" },
  { label: "Student Life", href: "/student-life" },
  { label: "Activities & Events", href: "/events" },
];

export const FOOTER_ADMISSIONS_LINKS = [
  { label: "Academics Overview", href: "/academics" },
  { label: "Admission Procedure", href: "/admissions/procedure" },
  { label: "Fee Structure", href: "/admissions/fees" },
  { label: "Online Admission", href: "/admissions/apply" },
  { label: "Pay Fees Online", href: "/pay-fees" },
];

export const FOOTER_COMMUNITY_LINKS = [
  { label: "Gallery", href: "/gallery" },
  { label: "News & Updates", href: "/news" },
  { label: "Parent Corner", href: "/parent-corner" },
  { label: "Student Corner", href: "/student-corner" },
  { label: "Careers", href: "/careers" },
];
