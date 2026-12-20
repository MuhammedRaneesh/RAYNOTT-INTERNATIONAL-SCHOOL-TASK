export const ABOUT_JUMP_LINKS = [
  { label: "Overview", href: "/about" },
  { label: "Our History", href: "/about/history" },
  { label: "Vision", href: "/about/vision" },
  { label: "Mission", href: "/about/mission" },
  { label: "Core Values", href: "/about/values" },
  { label: "Philosophy", href: "/about/philosophy" },
  { label: "Chairman", href: "/about/chairman" },
  { label: "Director", href: "/about/director" },
  { label: "Principal", href: "/about/principal" },
  { label: "Management", href: "/about/leadership" },
  { label: "Achievements", href: "/about/achievements" },
  { label: "Why Choose Us", href: "/about/why-choose-us" },
];

export const ABOUT_SLUGS = [
  "history",
  "vision",
  "mission",
  "values",
  "philosophy",
  "chairman",
  "director",
  "principal",
  "leadership",
  "management",
  "achievements",
  "why-choose-us",
] as const;

export type AboutSlug = (typeof ABOUT_SLUGS)[number];

export const HISTORY_TIMELINE = [
  {
    year: "2001",
    title: "Founding Campus",
    description:
      "Raynott International School opened its doors with 140 students, 12 dedicated teachers, and a vision for holistic education.",
  },
  {
    year: "2007",
    title: "Senior Secondary Wing",
    description:
      "Expanded to offer Science, Commerce, and Humanities streams with dedicated physics, chemistry, and biology laboratories.",
  },
  {
    year: "2014",
    title: "Sports & Performing Arts Complex",
    description:
      "Inaugurated our championship running track, basketball courts, and 600-seat acoustically treated auditorium.",
  },
  {
    year: "2020",
    title: "Digital Learning & ERP",
    description:
      "Launched interactive smart classrooms, coding studios, and our integrated parent–student digital campus portal.",
  },
  {
    year: "2026",
    title: "Global Innovation Hub",
    description:
      "Today Raynott serves 2,400+ families with dedicated STEM & robotics labs, sustainability programmes, and international exchange cohorts.",
  },
];

export const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "Acting with honesty, fairness, and respect across classrooms, playgrounds, and community work.",
  },
  {
    title: "Curiosity",
    description:
      "Welcoming thoughtful questions, hands-on experimentation, and independent discovery every day.",
  },
  {
    title: "Excellence",
    description:
      "Maintaining high academic and personal standards paired with steady, compassionate mentorship.",
  },
  {
    title: "Inclusion",
    description:
      "Celebrating diverse backgrounds, learning paces, and talents so every student feels they belong.",
  },
  {
    title: "Responsibility",
    description:
      "Encouraging ownership of learning, care for peers, and stewardship of the environment.",
  },
  {
    title: "Collaboration",
    description:
      "Building strong partnerships among students, teachers, and families to support whole-child growth.",
  },
];

export const PHILOSOPHY_POINTS = [
  {
    title: "Learner-centered pace",
    description:
      "Every classroom balances structured mastery with remedial support and advanced enrichment so each child grows confidently.",
  },
  {
    title: "Inquiry over rote memory",
    description:
      "Concepts come alive through lab investigations, projects, storytelling, debate, and real-world problem solving.",
  },
  {
    title: "Character alongside grades",
    description:
      "Empathy, resilience, communication, and ethical judgment are taught intentionally alongside mathematics and science.",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    id: "chairman",
    role: "Chairman's Message",
    name: "Dr. Vikramaditya Sen",
    designation: "Founder & Chairman",
    image: "/images/chairman.jpg",
    initials: "VS",
    tone: "bg-dark text-white",
    quote:
      "Education is the foundation of a thoughtful society. At Raynott, we invest in inspiring spaces and dedicated mentors so every child thrives.",
    paragraphs: [
      "When we laid the first brick of Raynott International School in 2001, our commitment was simple: build a school where intellectual rigor never comes at the expense of warmth, curiosity, or human values.",
      "Over the past two decades, we have watched thousands of students step out as engineers, doctors, artists, educators, and civic leaders. Every decision we make — from faculty training to our STEM labs and green campus — keeps one question at the center: how does this help a child grow wiser and kinder?",
    ],
  },
  {
    id: "director",
    role: "Director's Message",
    name: "Mr. Rohan Deshpande",
    designation: "Director, Strategy & Academics",
    image: null,
    initials: "RD",
    tone: "bg-primary text-white",
    quote:
      "Preparing students for tomorrow means teaching them how to think critically, adapt fearlessly, and collaborate across cultures.",
    paragraphs: [
      "Modern education extends far beyond textbooks and board examinations. Our academic roadmap weaves digital fluency, robotics, communication skills, and experiential projects into daily learning across every grade level.",
      "Through transparent ERP reporting and open dialogue with families, we ensure parents always feel informed, heard, and supported throughout their child's journey at Raynott.",
    ],
  },
  {
    id: "principal",
    role: "Principal's Message",
    name: "Dr. Meera Deshmukh",
    designation: "Principal",
    image: "/images/principal.jpg",
    initials: "MD",
    tone: "bg-accent text-dark",
    quote:
      "Every classroom at Raynott is built around curiosity, kindness, and steady mentorship so students grow into confident global citizens.",
    paragraphs: [
      "Walking through our corridors each morning, you hear music rehearsal alongside lively debate, kindergarten laughter next to robotics prototypes. That energy reflects a school where every learner is truly seen and encouraged.",
      "Our teachers partner closely with parents to nurture both academic excellence and emotional wellbeing — celebrating effort, resilience, and personal progress as proudly as top examination scores.",
    ],
  },
];

export const MANAGEMENT_TEAM = [
  {
    name: "Mrs. Anjali Krishnan",
    role: "Vice Principal — Senior Wing",
    department: "Grades 9 – 12 & Board Academics",
    initials: "AK",
  },
  {
    name: "Mr. Suresh Nair",
    role: "Dean of Student Affairs",
    department: "Pastoral Care, Clubs & Discipline",
    initials: "SN",
  },
  {
    name: "Dr. Kavita Iyer",
    role: "Head of Curriculum & Innovation",
    department: "STEM, Research & Assessment",
    initials: "KI",
  },
  {
    name: "Mr. Rajesh Kulkarni",
    role: "Director of Athletics",
    department: "Sports Academies & Tournaments",
    initials: "RK",
  },
];

export const SCHOOL_LEADERSHIP_ROLES = [
  {
    title: "Early Years Coordinator",
    name: "Ms. Neha Sharma",
    scope: "Nursery – UKG Montessori & Literacy",
  },
  {
    title: "Primary Wing Coordinator",
    name: "Ms. Priya Menon",
    scope: "Grades 1 – 5 Foundational Programmes",
  },
  {
    title: "Middle School Coordinator",
    name: "Mr. Aditya Rao",
    scope: "Grades 6 – 8 Inquiry & Robotics Tracks",
  },
  {
    title: "Head of Admissions",
    name: "Mrs. Shalini Verma",
    scope: "Enrolment, Campus Tours & Parent Desk",
  },
  {
    title: "Chief Technology Officer",
    name: "Mr. Pranav Joshi",
    scope: "School ERP, Smart Labs & Digital Safety",
  },
  {
    title: "Lead School Counsellor",
    name: "Dr. Divya Mathew",
    scope: "Wellbeing, Learning Support & Careers",
  },
];

export const ABOUT_ACHIEVEMENT_STATS = [
  { value: "100%", label: "Board pass rate with 94% distinction average" },
  { value: "98.6%", label: "Highest Grade 12 aggregate score in 2026" },
  { value: "42+", label: "National Science & Math Olympiad honors" },
  { value: "14", label: "Inter-school championship gold medals" },
];

export const ABOUT_ACHIEVEMENT_LIST = [
  {
    year: "2026",
    title: "South Zone Robotics Challenge — First Place",
    detail: "Grade 10 student team recognized for a solar-powered smart irrigation prototype.",
  },
  {
    year: "2026",
    title: "Overall City Athletics Championship Trophy",
    detail: "Under-14 and Under-17 squads led the medal tally across track relays and basketball.",
  },
  {
    year: "2025",
    title: "Excellence in Holistic Education Award",
    detail: "Honored for integrating performing arts, counselling, and sustainability into core schooling.",
  },
  {
    year: "2025",
    title: "Regional Model United Nations — Best School Delegation",
    detail: "Eight student delegates earned individual diplomacy and research commendations.",
  },
];

export const ABOUT_WHY_CHOOSE = [
  {
    title: "Individual attention",
    description: "An 18:1 student–teacher ratio ensures every learner is mentored at their own pace.",
  },
  {
    title: "Activity & project-based learning",
    description: "Hands-on studio tasks and interdisciplinary projects turn theory into lasting skill.",
  },
  {
    title: "Modern digital ecosystem",
    description: "Interactive classrooms, coding labs, and transparent ERP tracking for parents.",
  },
  {
    title: "Safe, caring green campus",
    description: "CCTV coverage, GPS transport, certified infirmary, and full-time counsellors.",
  },
  {
    title: "Balanced sports & arts",
    description: "Dedicated coaches and studios for athletics, music, theatre, pottery, and debate.",
  },
  {
    title: "Competitive exam readiness",
    description: "Integrated Olympiad, SAT, and entrance mentorship built right into school hours.",
  },
];
