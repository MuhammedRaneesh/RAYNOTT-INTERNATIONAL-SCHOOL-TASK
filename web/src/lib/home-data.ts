export const HERO_QUICK_LINKS = [
  { label: "Online Admission Form", href: "/admissions/apply", icon: "file-pen" as const },
  { label: "Admission Status Tracking", href: "/admissions/status", icon: "clipboard-check" as const },
  { label: "Book a Campus Visit", href: "/admissions/visit", icon: "calendar" as const },
  { label: "Pay Fees", href: "/pay-fees", icon: "wallet" as const },
];

export const VISION_MISSION = [
  {
    title: "Vision",
    icon: "eye" as const,
    text: "To create an inspiring educational environment where every student develops knowledge, confidence, leadership and a passion for lifelong learning.",
  },
  {
    title: "Mission",
    icon: "flag" as const,
    text: "To deliver meaningful education through academic excellence, innovation, character development, technology and extracurricular opportunities.",
  },
];

export const LEADERSHIP_MESSAGES = [
  {
    role: "Chairman's Message",
    name: "Dr. Vikramaditya Sen",
    designation: "Chairman",
    image: "/images/chairman.jpg",
    quote:
      "Education is the foundation of a thoughtful society. At Raynott, we invest in inspiring spaces and dedicated mentors so every child thrives.",
    href: "/about/chairman",
  },
  {
    role: "Principal's Message",
    name: "Dr. Meera Deshmukh",
    designation: "Principal",
    image: "/images/principal.jpg",
    quote:
      "Every classroom at Raynott is built around curiosity, kindness, and steady mentorship so students grow into confident global citizens.",
    href: "/about/principal",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Individual attention",
    description: "Small class ratios ensure every learner is guided at their own pace.",
    icon: "user-check" as const,
  },
  {
    title: "Activity-based education",
    description: "Hands-on studio tasks turn abstract concepts into lasting understanding.",
    icon: "puzzle" as const,
  },
  {
    title: "Digital learning",
    description: "Interactive smart boards, coding labs, and safe digital literacy tools.",
    icon: "laptop" as const,
  },
  {
    title: "Project-based learning",
    description: "Cross-disciplinary team challenges build real-world problem solving.",
    icon: "compass" as const,
  },
  {
    title: "Experiential learning",
    description: "Field expeditions, lab discovery, and reflective portfolios.",
    icon: "flask" as const,
  },
  {
    title: "Competitive examination preparation",
    description: "Structured olympiad, SAT, and entrance mentorship built into school hours.",
    icon: "award" as const,
  },
];

export const ACADEMIC_PROGRAMMES = [
  {
    id: "pre-primary",
    title: "Pre-Primary Education",
    grades: "Nursery – UKG",
    description: "Joyful sensory discovery and early literacy.",
    image: "/images/prog-preprimary.jpg",
    href: "/academics/pre-primary",
  },
  {
    id: "primary",
    title: "Primary Education",
    grades: "Grades 1 – 5",
    description: "Foundational numeracy, languages, and inquiry.",
    image: "/images/welcome-library.jpg",
    href: "/academics/primary",
  },
  {
    id: "middle-school",
    title: "Middle School",
    grades: "Grades 6 – 8",
    description: "Analytical science, coding, and humanities.",
    image: "/images/infra-stem-lab.jpg",
    href: "/academics/middle",
  },
  {
    id: "secondary",
    title: "Secondary Education",
    grades: "Grades 9 – 10",
    description: "Rigorous board preparation and electives.",
    image: "/images/infra-library.jpg",
    href: "/academics/secondary",
  },
  {
    id: "senior-secondary",
    title: "Senior Secondary Education",
    grades: "Grades 11 – 12",
    description: "Global university pathways and research.",
    image: "/images/prog-senior.jpg",
    href: "/academics/senior-secondary",
  },
];

export const SPECIAL_FEATURES = [
  "Remedial classes",
  "Advanced learning programmes",
  "Language development",
  "Reading and writing programmes",
  "Academic progress tracking",
  "Teacher-student interaction",
  "Homework and assignments",
  "Assessment methodology",
];

export const INFRASTRUCTURE_MOSAIC = [
  { label: "Classroom", image: "/images/prog-senior.jpg", alt: "Smart Classroom at Raynott" },
  { label: "Lab", image: "/images/infra-stem-lab.jpg", alt: "Science and Robotics Lab" },
  { label: "Library", image: "/images/infra-library.jpg", alt: "Sunlit School Library" },
  { label: "Ground", image: "/images/infra-sports.jpg", alt: "Sports Ground and Basketball Court" },
  { label: "Auditorium", image: "/images/activities-arts.jpg", alt: "School Auditorium and Performing Arts Stage" },
];

export const BEYOND_CLASSROOM = [
  {
    title: "Robotics & Maker Studios",
    description: "Weekly engineering challenges, coding hackathons, and design thinking workshops.",
    image: "/images/infra-stem-lab.jpg",
  },
  {
    title: "Model UN & Global Exchange",
    description: "International debate conferences and partner-school cultural immersion trips.",
    image: "/images/prog-senior.jpg",
  },
  {
    title: "Community & Eco Leadership",
    description: "Student-led sustainability gardens, literacy drives, and neighbourhood outreach.",
    image: "/images/hero-campus.jpg",
  },
];

export const SPORTS_ACTIVITIES = [
  {
    title: "Track & Field Athletics",
    description: "Coached sprints, football, and inter-school tournaments.",
    image: "/images/infra-sports.jpg",
  },
  {
    title: "Theatre & Music",
    description: "Choir, classical & contemporary ensembles, and drama.",
    image: "/images/activities-arts.jpg",
  },
  {
    title: "Fine Arts & Pottery",
    description: "Drawing, sculpture, and annual student exhibitions.",
    image: "/images/prog-preprimary.jpg",
  },
  {
    title: "Chess & Literary Club",
    description: "Strategic thinking, creative writing, and public speaking.",
    image: "/images/infra-library.jpg",
  },
];

export const NEWS_ITEMS = [
  {
    slug: "annual-stem-innovation-expo",
    date: "18 Jan 2027",
    title: "Annual STEM & Innovation Expo",
    description:
      "Students from Grades 4 to 11 showcase clean-energy prototypes and robotics builds.",
  },
  {
    slug: "inter-school-athletics-meet",
    date: "04 Feb 2027",
    title: "Inter-School Athletics Meet",
    description:
      "Over 16 partner schools join Raynott’s championship track for a two-day festival.",
  },
  {
    slug: "parent-open-house",
    date: "22 Feb 2027",
    title: "Parent Open House & Campus Walk",
    description:
      "Meet our academic coordinators and tour our classrooms for 2026–27 admissions.",
  },
];

export const STUDENT_ACHIEVEMENTS = [
  {
    name: "Aarav Mehta",
    initials: "AM",
    tone: "bg-primary text-white",
    achievement: "Gold Medalist, National Science Olympiad 2026",
  },
  {
    name: "Diya Kulkarni",
    initials: "DK",
    tone: "bg-accent text-dark",
    achievement: "Best Delegate, Regional Model United Nations",
  },
  {
    name: "Rohan Verma",
    initials: "RV",
    tone: "bg-dark text-white",
    achievement: "First Place, South Zone Robotics Challenge",
  },
  {
    name: "Sana Kapoor",
    initials: "SK",
    tone: "bg-sky text-dark",
    achievement: "100% Merit Scholarship, Global Scholars Programme",
  },
];

export const PARENT_TESTIMONIALS = [
  {
    quote:
      "The teachers know our daughter’s strengths so well. She comes home excited to talk about her science projects every day.",
    author: "Ananya Rao",
    role: "Parent, Grade 5",
  },
  {
    quote:
      "Transparent parent communication, attentive pastoral care, and genuine academic rigour. Moving to Raynott was the best choice.",
    author: "David & Priya Nair",
    role: "Parents, Grade 9",
  },
  {
    quote:
      "From sports mornings to reading circles, our son has grown more confident and independent in just two terms.",
    author: "Karthik Iyer",
    role: "Parent, Grade 2",
  },
];

export const GALLERY_PHOTOS = [
  { src: "/images/hero-campus.jpg", alt: "Students walking across campus courtyard", label: "Campus Courtyard" },
  { src: "/images/infra-stem-lab.jpg", alt: "Robotics and STEM lab session", label: "STEM & Robotics Lab" },
  { src: "/images/infra-library.jpg", alt: "Sunlit modern school library", label: "School Library" },
  { src: "/images/prog-preprimary.jpg", alt: "Pre-primary Montessori activity", label: "Early Years Studio" },
  { src: "/images/infra-sports.jpg", alt: "Outdoor basketball and athletics", label: "Sports Grounds" },
  { src: "/images/activities-arts.jpg", alt: "Students rehearsing performing arts", label: "Music & Theatre" },
];
