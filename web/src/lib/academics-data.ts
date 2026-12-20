export interface AcademicProgramme {
  id: string;
  hashAliases: string[];
  tabLabel: string;
  stageRange: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  subjects: string[];
  assessmentNote: string;
  weeklyHours: string;
}

export const ACADEMIC_PROGRAMMES: AcademicProgramme[] = [
  {
    id: "pre-primary",
    hashAliases: ["#pre-primary", "#preprimary"],
    tabLabel: "Pre-Primary Education",
    stageRange: "Nursery · LKG · UKG (Ages 3–6)",
    title: "Pre-Primary Education",
    description:
      "Our Pre-Primary wing nurtures natural curiosity through joyful play, storytelling, sensory exploration, and early numeracy. Children build foundational language skills, social confidence, and motor coordination in a warm, secure classroom setting.",
    highlights: [
      "Phonics and early literacy foundations",
      "Play-way and Montessori-inspired centres",
      "Music, movement, and creative expression",
      "Dedicated caring homeroom educators",
    ],
    image: "/images/prog-preprimary.jpg",
    imageAlt: "Pre-Primary Education learners doing hands-on Montessori activities",
    subjects: [
      "Early English & Phonics",
      "Number Concepts & Shapes",
      "Environmental Awareness",
      "Storytelling, Art & Clay",
      "Music, Rhythm & Free Play",
    ],
    assessmentNote: "Observation-based developmental portfolios shared twice every term.",
    weeklyHours: "22.5 hrs / week · 8:30 AM – 1:00 PM",
  },
  {
    id: "primary",
    hashAliases: ["#primary"],
    tabLabel: "Primary Education",
    stageRange: "Grades I – V (Ages 6–11)",
    title: "Primary Education",
    description:
      "Primary Education strengthens core literacy, mathematical reasoning, and environmental awareness through thematic units and hands-on projects. Students develop independent reading habits, collaborative teamwork, and confident communication.",
    highlights: [
      "Structured English, second & third languages",
      "Concept-first mathematics & discovery labs",
      "Digital literacy and coding fundamentals",
      "Continuous formative feedback",
    ],
    image: "/images/welcome-library.jpg",
    imageAlt: "Primary school students reading and collaborating in the library",
    subjects: [
      "English Language & Literature",
      "Second & Third Languages",
      "Mathematics & Mental Reasoning",
      "Environmental Studies & Science",
      "Computer Basics, Arts & PE",
    ],
    assessmentNote: "Activity-based worksheets, oral fluency checks, and periodic mastery reviews.",
    weeklyHours: "30 hrs / week · 8:15 AM – 2:30 PM",
  },
  {
    id: "middle",
    hashAliases: ["#middle", "#middle-school"],
    tabLabel: "Middle School",
    stageRange: "Grades VI – VIII (Ages 11–14)",
    title: "Middle School",
    description:
      "Middle School transitions learners into analytical inquiry across sciences, humanities, mathematics, and computing. Research assignments, robotics workshops, and structured debates sharpen critical thinking and self-directed study skills.",
    highlights: [
      "Dedicated physics, chemistry & biology labs",
      "Interdisciplinary STEM & maker projects",
      "Olympiad and foundation skill tracks",
      "Guided academic mentoring",
    ],
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Middle school students collaborating in the STEM and robotics lab",
    subjects: [
      "English & Foreign / Regional Languages",
      "Mathematics & Data Foundations",
      "Integrated Science (Physics, Chemistry, Biology)",
      "Social Sciences & Civic Studies",
      "Coding, Robotics & Performing Arts",
    ],
    assessmentNote: "Term assessments balanced with lab journals, projects, and seminar presentations.",
    weeklyHours: "32.5 hrs / week · 8:15 AM – 3:00 PM",
  },
  {
    id: "secondary",
    hashAliases: ["#secondary"],
    tabLabel: "Secondary Education",
    stageRange: "Grades IX – X (Ages 14–16)",
    title: "Secondary Education",
    description:
      "Secondary Education prepares students for board examinations with conceptual depth, regular mock assessments, and structured lab practicals. Personalised progress reviews and career orientation help every learner identify strengths early.",
    highlights: [
      "Comprehensive board exam readiness",
      "Weekly practice papers & doubt clinics",
      "Applied science & computer applications",
      "One-on-one stream counselling",
    ],
    image: "/images/infra-library.jpg",
    imageAlt: "Secondary school students studying inside the central library",
    subjects: [
      "English Language & Literature",
      "Second Language",
      "Mathematics (Standard / Applied)",
      "Physics, Chemistry & Biology",
      "History, Geography, Civics & Economics",
      "Information Technology / AI Applications",
    ],
    assessmentNote: "Structured unit tests, practical lab evaluations, and full mock board exams.",
    weeklyHours: "34 hrs / week · 8:15 AM – 3:15 PM",
  },
  {
    id: "senior-secondary",
    hashAliases: ["#senior-secondary", "#senior"],
    tabLabel: "Senior Secondary Education",
    stageRange: "Grades XI – XII (Ages 16–18)",
    title: "Senior Secondary Education",
    description:
      "Senior Secondary offers specialised Science, Commerce, and Humanities streams paired with competitive entrance preparation and global university advising. Students graduate with academic rigour, leadership experience, and clear career direction.",
    highlights: [
      "Science, Commerce & Humanities streams",
      "Competitive exam & portfolio coaching",
      "Research seminars & university guidance",
      "Advanced laboratory & library access",
    ],
    image: "/images/prog-senior.jpg",
    imageAlt: "Senior secondary students in an interactive seminar classroom",
    subjects: [
      "Science: Physics, Chemistry, Maths / Biology / CS",
      "Commerce: Accountancy, Business Studies, Economics, Maths",
      "Humanities: Political Science, Psychology, History, Sociology",
      "Core English & Elective Research Seminar",
    ],
    assessmentNote: "Board-aligned internals, viva practicals, mock papers, and university portfolio tracking.",
    weeklyHours: "35 hrs / week · 8:15 AM – 3:20 PM",
  },
];

export type FeatureIconKey =
  | "book-open"
  | "list"
  | "layers"
  | "calendar"
  | "clock"
  | "file-check"
  | "check-square"
  | "clipboard"
  | "laptop"
  | "puzzle"
  | "compass"
  | "flask"
  | "user"
  | "graduation-cap"
  | "rocket"
  | "award"
  | "languages"
  | "pen-line"
  | "trending-up"
  | "messages-square";

export interface FeatureGroup {
  id: string;
  title: string;
  subtitle: string;
  surface: "sky" | "white" | "mist";
  items: { label: string; icon: FeatureIconKey; note: string }[];
}

export const ACADEMIC_FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "curriculum",
    title: "Curriculum and planning",
    subtitle: "Clear schedules, transparent syllabi, and structured evaluation across every term.",
    surface: "sky",
    items: [
      { label: "Curriculum details", icon: "book-open", note: "Aligned national & global benchmarks" },
      { label: "Class-wise syllabus", icon: "list", note: "Structured term-by-term coverage" },
      { label: "Subject-wise learning", icon: "layers", note: "Depth across sciences, arts & languages" },
      { label: "Academic calendar", icon: "calendar", note: "Planned events, terms & holidays" },
      { label: "Daily timetable", icon: "clock", note: "Balanced academics, labs & sports" },
      { label: "Examination schedules", icon: "file-check", note: "Published well ahead of each cycle" },
      { label: "Assessment methodology", icon: "check-square", note: "Formative checks plus term mastery" },
    ],
  },
  {
    id: "digital",
    title: "Learning methods",
    subtitle: "Active classroom approaches combining digital fluency with hands-on exploration.",
    surface: "white",
    items: [
      { label: "Homework and assignments", icon: "clipboard", note: "Purposeful practice shared via ERP" },
      { label: "Digital learning", icon: "laptop", note: "Smart boards, coding & e-resources" },
      { label: "Activity-based education", icon: "puzzle", note: "Concept discovery through doing" },
      { label: "Project-based learning", icon: "compass", note: "Collaborative real-world challenges" },
      { label: "Experiential learning", icon: "flask", note: "Labs, fieldwork & reflective journals" },
      { label: "Individual attention", icon: "user", note: "18:1 ratio for tailored guidance" },
    ],
  },
  {
    id: "support",
    title: "Support and growth",
    subtitle: "Targeted enrichment, language fluency, and caring mentorship for every pace.",
    surface: "mist",
    items: [
      { label: "Remedial classes", icon: "graduation-cap", note: "Gentle extra support when needed" },
      { label: "Advanced learning programmes", icon: "rocket", note: "Extension tracks for high achievers" },
      { label: "Competitive examination preparation", icon: "award", note: "Olympiad, JEE, NEET & CUET foundations" },
      { label: "Language development", icon: "languages", note: "Multilingual fluency & speaking labs" },
      { label: "Reading and writing programmes", icon: "pen-line", note: "Daily library hours & creative writing" },
      { label: "Academic progress tracking", icon: "trending-up", note: "Live analytics for parents & mentors" },
      { label: "Teacher-student interaction", icon: "messages-square", note: "Open mentorship & doubt clinics" },
    ],
  },
];

export const CALENDAR_MILESTONES = [
  { date: "02 Jun 2026", term: "Term 1", event: "Academic year begins for Nursery to Grade 12" },
  { date: "14 Aug 2026", term: "Term 1", event: "Periodic Assessment I & Parent-Teacher Interaction" },
  { date: "05 Oct 2026", term: "Term 1", event: "Mid-term break & optional STEM camp" },
  { date: "12 Nov 2026", term: "Term 2", event: "Term 2 classes begin · Sports trials open" },
  { date: "18 Jan 2027", term: "Term 2", event: "Annual STEM & Innovation Expo" },
  { date: "08 Mar 2027", term: "Term 2", event: "Annual Examinations & Progression Reviews" },
];
