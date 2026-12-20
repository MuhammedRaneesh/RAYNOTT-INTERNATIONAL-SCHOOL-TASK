export interface InfrastructureSpace {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const INFRASTRUCTURE_SPACES: InfrastructureSpace[] = [
  {
    id: "smart-classrooms",
    title: "Smart classrooms",
    shortLabel: "Classrooms",
    description:
      "Bright, air-conditioned-ready rooms with interactive boards and comfortable seating.",
    highlights: [
      "Interactive digital boards and audio-visual learning tools",
      "Ergonomic, age-appropriate seating with ample natural light",
      "Flexible layouts for group discussions and collaborative tasks",
    ],
    image: "/images/prog-senior.jpg",
    imageAlt: "Bright smart classroom at Raynott International School",
  },
  {
    id: "science-laboratories",
    title: "Science laboratories",
    shortLabel: "Science labs",
    description:
      "Physics, Chemistry and Biology labs with safety equipment for hands-on experimentation and discovery.",
    highlights: [
      "Separate Physics, Chemistry, and Biology discovery wings",
      "Certified fume hoods, eyewash stations, and protective gear",
      "Individual lab stations guided by trained lab demonstrators",
    ],
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Science laboratory equipped for hands-on experimentation",
  },
  {
    id: "computer-robotics-lab",
    title: "Computer and robotics lab",
    shortLabel: "Robotics lab",
    description:
      "Dedicated spaces equipped for coding, robotics kits and internet-safe devices across all grade levels.",
    highlights: [
      "Modern workstations for programming and digital design",
      "Hands-on robotics kits, sensors, and 3D prototyping tools",
      "Filtered, internet-safe devices monitored for student security",
    ],
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Students collaborating in the computer and robotics lab",
  },
  {
    id: "library",
    title: "Library",
    shortLabel: "Library",
    description:
      "A quiet, well-stocked space with books, magazines and digital resources.",
    highlights: [
      "Extensive collection of fiction, reference, and bilingual books",
      "Quiet reading alcoves and collaborative research tables",
      "Curated educational magazines and digital e-book terminals",
    ],
    image: "/images/infra-library.jpg",
    imageAlt: "Well-stocked sunlit school library and reading lounge",
  },
  {
    id: "sports-grounds",
    title: "Sports ground and indoor courts",
    shortLabel: "Sports",
    description:
      "Expansive outdoor turf and shaded indoor courts supporting physical fitness, teamwork, and competitive athletics.",
    highlights: [
      "Full-size football turf, cricket nets, and running track",
      "Indoor badminton, table tennis, and basketball courts",
      "Trained physical education coaches and hydration zones",
    ],
    image: "/images/infra-sports.jpg",
    imageAlt: "Outdoor sports ground and basketball court on campus",
  },
  {
    id: "auditorium",
    title: "Auditorium and activity hall",
    shortLabel: "Auditorium",
    description:
      "A versatile performance and assembly venue built for annual showcases, debates, and guest lectures.",
    highlights: [
      "Tiered auditorium seating with clear stage sightlines",
      "Acoustic panelling and dedicated stage lighting",
      "Adjacent multi-purpose activity hall for indoor workshops",
    ],
    image: "/images/activities-arts.jpg",
    imageAlt: "School auditorium stage and performing arts rehearsal",
  },
  {
    id: "creative-rooms",
    title: "Art, music and dance rooms",
    shortLabel: "Arts rooms",
    description:
      "Inspiring creative studios where students explore visual arts, vocal and instrumental music, and expressive dance.",
    highlights: [
      "Sunlit painting, sketching, and sculpture studio",
      "Sound-insulated instrumental and choir practice rooms",
      "Dedicated dance studio with cushioned wooden flooring",
    ],
    image: "/images/prog-preprimary.jpg",
    imageAlt: "Bright creative activity studio for young learners",
  },
  {
    id: "safety-security",
    title: "Safety and security",
    shortLabel: "Safety",
    description:
      "Comprehensive campus protection combining CCTV, controlled entry, fire safety, trained security staff, and a dedicated medical room.",
    highlights: [
      "Campus CCTV supervision and visitor-verified controlled entry",
      "Fire safety equipment and trained security personnel",
      "Dedicated campus medical and first-aid room",
    ],
    image: "/images/hero-campus.jpg",
    imageAlt: "Welcoming and organised Raynott International School campus courtyard",
  },
];
