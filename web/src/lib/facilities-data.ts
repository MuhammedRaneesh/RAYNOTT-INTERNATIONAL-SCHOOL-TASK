export type FacilityIconName =
  | "monitor"
  | "flask"
  | "laptop"
  | "book-open"
  | "calculator"
  | "languages"
  | "trophy"
  | "activity"
  | "waves"
  | "dumbbell"
  | "music"
  | "sparkles"
  | "palette"
  | "theater"
  | "layers"
  | "heart-pulse"
  | "message-circle"
  | "life-buoy"
  | "coffee"
  | "utensils"
  | "droplets"
  | "shield-check"
  | "camera"
  | "door-open"
  | "badge-check"
  | "alert-circle"
  | "bus"
  | "map"
  | "smartphone"
  | "globe"
  | "cpu";

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  category: string;
  icon: FacilityIconName;
  available: boolean;
  note?: string;
}

export const FACILITIES_HERO_HIGHLIGHTS = [
  "Learning Spaces",
  "Sports & Recreation",
  "Student Wellbeing",
];

export const ACADEMIC_FACILITIES: FacilityItem[] = [
  {
    id: "smart-classrooms",
    title: "Smart Classrooms",
    description:
      "Modern learning environments designed to support interactive lessons, classroom collaboration, and technology-assisted education.",
    image: "/images/prog-senior.jpg",
    imageAlt: "Students in a sunlit modern classroom during an interactive lesson",
    category: "Classrooms",
    icon: "monitor",
    available: true,
  },
  {
    id: "science-laboratories",
    title: "Science Laboratories",
    description:
      "Practical learning spaces where students can explore scientific concepts through experiments, demonstrations, and guided activities.",
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Students collaborating in a science and STEM laboratory",
    category: "Laboratories",
    icon: "flask",
    available: true,
  },
  {
    id: "computer-laboratories",
    title: "Computer Laboratories",
    description:
      "Technology-focused learning spaces that help students develop digital awareness, computing skills, and confidence with technology.",
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Learners working on laptops and digital tools in a lab",
    category: "Laboratories",
    icon: "laptop",
    available: true,
  },
  {
    id: "school-library",
    title: "School Library",
    description:
      "A welcoming reading and learning space where students can explore books, discover new interests, and develop a lifelong reading habit.",
    image: "/images/infra-library.jpg",
    imageAlt: "Spacious modern school library with sunlit reading nooks",
    category: "Library",
    icon: "book-open",
    available: true,
  },
  {
    id: "mathematics-laboratory",
    title: "Mathematics Laboratory",
    description:
      "An activity-oriented learning environment where mathematical ideas can be explored through models, puzzles, and hands-on activities.",
    image: "/images/prog-preprimary.jpg",
    imageAlt: "Students exploring geometric models and hands-on learning blocks",
    category: "Laboratories",
    icon: "calculator",
    available: true,
  },
  {
    id: "language-laboratory",
    title: "Language Laboratory",
    description:
      "A supportive space for developing communication, listening, pronunciation, and language-learning skills.",
    image: "/images/welcome-library.jpg",
    imageAlt: "Students engaged in group reading and language discussion",
    category: "Classrooms",
    icon: "languages",
    available: true,
  },
];

export const SPORTS_FACILITIES: FacilityItem[] = [
  {
    id: "football-ground",
    title: "Football Ground",
    description:
      "Space for football practice, teamwork, and outdoor sports activities.",
    image: "/images/infra-sports.jpg",
    imageAlt: "Outdoor school sports campus and field on a sunny morning",
    category: "Outdoor",
    icon: "trophy",
    available: true,
  },
  {
    id: "basketball-court",
    title: "Basketball Court",
    description:
      "A space for developing coordination, teamwork, and basketball skills.",
    category: "Outdoor",
    icon: "activity",
    available: true,
  },
  {
    id: "indoor-sports-area",
    title: "Indoor Sports Area",
    description:
      "An environment for indoor games and recreational activities.",
    category: "Indoor",
    icon: "dumbbell",
    available: true,
  },
  {
    id: "athletics-facilities",
    title: "Athletics Facilities",
    description:
      "Spaces for running, fitness, and physical development.",
    category: "Track & Field",
    icon: "activity",
    available: true,
  },
  {
    id: "swimming-pool",
    title: "Swimming Pool",
    description:
      "Swimming and aquatic activities, subject to confirmed campus availability.",
    category: "Aquatics",
    icon: "waves",
    available: true,
    note: "Confirm availability with admissions",
  },
  {
    id: "physical-education-area",
    title: "Physical Education Area",
    description:
      "Spaces for fitness activities, exercise, and supervised physical education.",
    category: "Fitness",
    icon: "dumbbell",
    available: true,
  },
];

export const CREATIVE_FACILITIES: FacilityItem[] = [
  {
    id: "auditorium",
    title: "Auditorium",
    description:
      "A venue for school gatherings, performances, presentations, and special events.",
    image: "/images/activities-arts.jpg",
    imageAlt: "Students rehearsing music and theatre on the school auditorium stage",
    category: "Performing Arts",
    icon: "theater",
    available: true,
  },
  {
    id: "music-room",
    title: "Music Room",
    description:
      "An environment for exploring music, instruments, rhythm, and musical expression.",
    category: "Music",
    icon: "music",
    available: true,
  },
  {
    id: "dance-studio",
    title: "Dance Studio",
    description:
      "A dedicated creative space for movement, dance, coordination, and performance practice.",
    category: "Movement",
    icon: "sparkles",
    available: true,
  },
  {
    id: "art-craft-room",
    title: "Art & Craft Room",
    description:
      "A space where students can experiment with colours, materials, design, and creative ideas.",
    category: "Visual Arts",
    icon: "palette",
    available: true,
  },
  {
    id: "performing-arts-space",
    title: "Performing Arts Space",
    description:
      "An environment that encourages students to develop stage confidence and express themselves through performance.",
    category: "Theatre",
    icon: "theater",
    available: true,
  },
  {
    id: "activity-rooms",
    title: "Activity Rooms",
    description:
      "Flexible spaces for creative projects, collaborative activities, and practical learning.",
    category: "Studios",
    icon: "layers",
    available: true,
  },
];

export const WELLBEING_FACILITIES: FacilityItem[] = [
  {
    id: "medical-first-aid",
    title: "Medical & First Aid Room",
    description:
      "A dedicated space for basic first aid and student care when assistance is needed.",
    category: "Care",
    icon: "heart-pulse",
    available: true,
  },
  {
    id: "counselling-support",
    title: "Counselling Support",
    description:
      "Supportive guidance that helps students navigate academic, social, and personal challenges.",
    category: "Guidance",
    icon: "message-circle",
    available: true,
  },
  {
    id: "student-support-services",
    title: "Student Support Services",
    description:
      "Resources and guidance designed to support individual learning needs and student development.",
    category: "Support",
    icon: "life-buoy",
    available: true,
  },
  {
    id: "rest-common-areas",
    title: "Rest & Common Areas",
    description:
      "Comfortable spaces where students can relax and interact during appropriate school breaks.",
    category: "Comfort",
    icon: "coffee",
    available: true,
  },
  {
    id: "wellness-facilities",
    title: "Wellness Facilities",
    description:
      "Resources and activities that encourage healthy habits and overall wellbeing.",
    category: "Wellbeing",
    icon: "sparkles",
    available: true,
  },
];

export const DINING_FACILITIES: FacilityItem[] = [
  {
    id: "school-cafeteria",
    title: "School Cafeteria",
    description:
      "A designated space for students to enjoy meals and refreshments.",
    image: "/images/hero-campus.jpg",
    imageAlt: "Students in a shared sunlit campus courtyard area",
    category: "Dining",
    icon: "utensils",
    available: true,
  },
  {
    id: "dining-area",
    title: "Dining Area",
    description: "An organised space for comfortable dining.",
    image: "/images/welcome-library.jpg",
    imageAlt: "Bright organized indoor seating tables for student groups",
    category: "Dining",
    icon: "utensils",
    available: true,
  },
  {
    id: "drinking-water",
    title: "Drinking Water Facilities",
    description: "Convenient access to drinking water across the campus.",
    category: "Everyday",
    icon: "droplets",
    available: true,
  },
  {
    id: "washrooms",
    title: "Clean Washrooms",
    description:
      "Student-friendly and regularly maintained washroom facilities.",
    category: "Everyday",
    icon: "sparkles",
    available: true,
  },
  {
    id: "student-common-areas",
    title: "Student Common Areas",
    description: "Shared spaces for interaction and relaxation.",
    image: "/images/infra-library.jpg",
    imageAlt: "Comfortable shared lounge and seating space for students",
    category: "Campus Life",
    icon: "coffee",
    available: true,
  },
];

export const SAFETY_FEATURES: FacilityItem[] = [
  {
    id: "campus-security",
    title: "Campus Security",
    description:
      "Campus access and visitor procedures designed to support an organised school environment.",
    category: "Safety",
    icon: "shield-check",
    available: true,
  },
  {
    id: "cctv-surveillance",
    title: "CCTV Surveillance",
    description:
      "Security monitoring systems, where installed, help support campus supervision.",
    category: "Supervision",
    icon: "camera",
    available: true,
  },
  {
    id: "controlled-entry",
    title: "Controlled Entry & Exit",
    description:
      "Entry and exit procedures designed to support student safety and campus management.",
    category: "Access",
    icon: "door-open",
    available: true,
  },
  {
    id: "visitor-management",
    title: "Visitor Management",
    description:
      "Visitor registration and identification procedures for organised campus access.",
    category: "Access",
    icon: "badge-check",
    available: true,
  },
  {
    id: "emergency-preparedness",
    title: "Emergency Preparedness",
    description:
      "Safety procedures and preparedness activities designed to help the school respond to emergencies.",
    category: "Preparedness",
    icon: "alert-circle",
    available: true,
  },
];

export const TRANSPORTATION_FEATURES: FacilityItem[] = [
  {
    id: "bus-services",
    title: "School Bus Services",
    description:
      "Information about available school transportation options for enrolled students.",
    category: "Transport",
    icon: "bus",
    available: true,
  },
  {
    id: "transport-routes",
    title: "Transportation Routes",
    description:
      "Contact the admissions team for confirmed service areas and current route availability.",
    category: "Routes",
    icon: "map",
    available: true,
  },
  {
    id: "bus-safety",
    title: "Bus Safety Information",
    description:
      "Review confirmed transportation safety procedures and pickup guidelines directly with our office.",
    category: "Safety",
    icon: "shield-check",
    available: true,
  },
  {
    id: "transport-enquiry",
    title: "Transport Enquiry",
    description:
      "Parents may request details about transportation availability during or after the admission process.",
    category: "Enquiry",
    icon: "message-circle",
    available: true,
  },
];

export const DIGITAL_LEARNING_FEATURES: FacilityItem[] = [
  {
    id: "digital-classrooms",
    title: "Digital Classrooms",
    description:
      "Technology-supported learning environments that can complement classroom teaching.",
    category: "Digital",
    icon: "monitor",
    available: true,
  },
  {
    id: "interactive-tools",
    title: "Interactive Learning Tools",
    description:
      "Digital tools that can make lessons more engaging and support visual learning.",
    category: "Digital",
    icon: "smartphone",
    available: true,
  },
  {
    id: "computer-learning",
    title: "Computer-Based Learning",
    description:
      "Opportunities for students to develop computing and digital skills.",
    category: "Computing",
    icon: "laptop",
    available: true,
  },
  {
    id: "digital-resources",
    title: "Digital Learning Resources",
    description:
      "Educational resources that can support independent learning and classroom activities.",
    category: "Resources",
    icon: "globe",
    available: true,
  },
  {
    id: "tech-supported-education",
    title: "Technology-Supported Education",
    description:
      "Appropriate use of technology to complement traditional teaching and practical learning.",
    category: "Integration",
    icon: "cpu",
    available: true,
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Classrooms",
  "Laboratories",
  "Library",
  "Sports",
  "Arts",
  "Dining",
  "Campus",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface FacilityGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
}

export const FACILITIES_GALLERY_ITEMS: FacilityGalleryItem[] = [
  {
    id: "gal-campus",
    src: "/images/hero-campus.jpg",
    alt: "Students walking across a sunlit school campus courtyard (placeholder image)",
    caption: "Campus courtyard and student walkway",
    category: "Campus",
  },
  {
    id: "gal-classroom",
    src: "/images/prog-senior.jpg",
    alt: "Senior students in a modern interactive classroom (placeholder image)",
    caption: "Smart collaborative classroom",
    category: "Classrooms",
  },
  {
    id: "gal-lab",
    src: "/images/infra-stem-lab.jpg",
    alt: "Students working on robotics and STEM kits in a laboratory (placeholder image)",
    caption: "Science, STEM & robotics laboratory",
    category: "Laboratories",
  },
  {
    id: "gal-library",
    src: "/images/infra-library.jpg",
    alt: "Bright school library with timber shelving and reading seating (placeholder image)",
    caption: "Central library and reading lounge",
    category: "Library",
  },
  {
    id: "gal-sports",
    src: "/images/infra-sports.jpg",
    alt: "Outdoor school sports campus and basketball court (placeholder image)",
    caption: "Outdoor sports grounds and courts",
    category: "Sports",
  },
  {
    id: "gal-arts",
    src: "/images/activities-arts.jpg",
    alt: "Students rehearsing music and theatre on an auditorium stage (placeholder image)",
    caption: "Auditorium and performing arts stage",
    category: "Arts",
  },
  {
    id: "gal-early",
    src: "/images/prog-preprimary.jpg",
    alt: "Young learners exploring wooden activity blocks (placeholder image)",
    caption: "Activity and mathematics discovery room",
    category: "Classrooms",
  },
  {
    id: "gal-dining",
    src: "/images/welcome-library.jpg",
    alt: "Bright shared seating area with student tables (placeholder image)",
    caption: "Shared student seating and discussion area",
    category: "Dining",
  },
];
