export type GalleryCategory =
  | "All"
  | "Campus"
  | "Classrooms"
  | "Sports"
  | "Annual Day"
  | "Festivals"
  | "Science fair"
  | "Trips";

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  alt: string;
  aspect: "arch" | "landscape" | "square" | "wide";
  extra?: boolean;
}

export interface GalleryVideo {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  alt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus",
  "Classrooms",
  "Sports",
  "Annual Day",
  "Festivals",
  "Science fair",
  "Trips",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "morning-arrival",
    title: "Morning arrival on campus",
    caption: "Morning arrival at Raynott International School main campus",
    category: "Campus",
    src: "/images/hero-campus.jpg",
    alt: "Students arriving and walking across the main campus courtyard (placeholder photograph)",
    aspect: "arch",
  },
  {
    id: "smart-classroom",
    title: "Smart classroom collaboration",
    caption: "Interactive smart classroom session with Grade 5 learners",
    category: "Classrooms",
    src: "/images/prog-senior.jpg",
    alt: "Students learning together in a bright classroom (placeholder photograph)",
    aspect: "landscape",
  },
  {
    id: "outdoor-sports",
    title: "Outdoor sports & athletics",
    caption: "Inter-house athletics and outdoor sports practice",
    category: "Sports",
    src: "/images/infra-sports.jpg",
    alt: "Students practicing outdoor sports and athletics (placeholder photograph)",
    aspect: "square",
  },
  {
    id: "annual-day-stage",
    title: "Annual Day stage showcase",
    caption: "Annual Day cultural showcase at Raynott Auditorium",
    category: "Annual Day",
    src: "/images/activities-arts.jpg",
    alt: "Students performing on stage during Annual Day celebrations (placeholder photograph)",
    aspect: "arch",
  },
  {
    id: "robotics-science-fair",
    title: "Robotics & Science Fair",
    caption: "Hands-on robotics and STEM experiments at the Science Fair",
    category: "Science fair",
    src: "/images/infra-stem-lab.jpg",
    alt: "Students working on robotics models in the STEM lab (placeholder photograph)",
    aspect: "wide",
  },
  {
    id: "festival-celebrations",
    title: "Festival celebrations",
    caption: "Pre-primary learners celebrating cultural festivals on campus",
    category: "Festivals",
    src: "/images/prog-preprimary.jpg",
    alt: "Pre-primary students enjoying creative festival activities (placeholder photograph)",
    aspect: "landscape",
  },
  {
    id: "library-reading",
    title: "Raynott Library reading hour",
    caption: "Quiet reading and research hours in the Raynott Library",
    category: "Campus",
    src: "/images/infra-library.jpg",
    alt: "Sunlit reading corner inside the school library (placeholder photograph)",
    aspect: "arch",
  },
  {
    id: "heritage-trip",
    title: "Educational heritage trip",
    caption: "Senior students on a leadership and heritage field trip",
    category: "Trips",
    src: "/images/welcome-library.jpg",
    alt: "Students collaborating during a group learning visit (placeholder photograph)",
    aspect: "landscape",
  },
  {
    id: "outdoor-excursion",
    title: "Outdoor learning excursion",
    caption: "Peer group outdoor excursion and nature walk",
    category: "Trips",
    src: "/images/hero-campus.jpg",
    alt: "Students smiling together during an outdoor campus walk (placeholder photograph)",
    aspect: "square",
  },
  // Extra photos revealed by "Load more photos"
  {
    id: "sports-day-champions",
    title: "Sports Day champions",
    caption: "Regional athletics highlights and house relays on Sports Day",
    category: "Sports",
    src: "/images/infra-sports.jpg",
    alt: "Students celebrating outdoor sports events (placeholder photograph)",
    aspect: "landscape",
    extra: true,
  },
  {
    id: "olympiad-presentation",
    title: "Olympiad model presentation",
    caption: "Students presenting science and engineering projects at the fair",
    category: "Science fair",
    src: "/images/infra-stem-lab.jpg",
    alt: "Students demonstrating a STEM project model (placeholder photograph)",
    aspect: "landscape",
    extra: true,
  },
  {
    id: "middle-school-seminar",
    title: "Middle School seminar",
    caption: "Guided group discussion and inquiry work in Middle School",
    category: "Classrooms",
    src: "/images/prog-senior.jpg",
    alt: "Middle school classroom discussion session (placeholder photograph)",
    aspect: "wide",
    extra: true,
  },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: "day-in-the-life",
    title: "A Day in the Life at Raynott",
    description: "Morning assembly, smart classrooms, and afternoon clubs.",
    duration: "02:45",
    thumbnail: "/images/hero-campus.jpg",
    alt: "A Day in the Life at Raynott video thumbnail (placeholder photograph)",
  },
  {
    id: "annual-day-highlights",
    title: "Annual Day Cultural Showcase",
    description: "Music, theatre, and classical dance performances.",
    duration: "04:12",
    thumbnail: "/images/activities-arts.jpg",
    alt: "Annual Day Cultural Showcase Highlights video thumbnail (placeholder photograph)",
  },
  {
    id: "stem-lab-tour",
    title: "STEM & Robotics Lab Tour",
    description: "Inside our innovation studios and science exhibition.",
    duration: "03:18",
    thumbnail: "/images/infra-stem-lab.jpg",
    alt: "STEM and Robotics Lab Tour video thumbnail (placeholder photograph)",
  },
];
