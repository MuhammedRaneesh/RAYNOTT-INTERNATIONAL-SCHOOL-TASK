export type EventCategory =
  | "All"
  | "Sports"
  | "Cultural"
  | "Academic"
  | "Festivals"
  | "Competitions";

export interface UpcomingEvent {
  id: string;
  month: string;
  day: string;
  isoDate: string;
  title: string;
  location: string;
  category: Exclude<EventCategory, "All">;
  summary: string;
}

export interface AnnualHighlight {
  month: string;
  highlight: string;
  accent?: boolean;
}

export interface SportDiscipline {
  id: string;
  name: string;
  note: string;
  icon: "cricket" | "football" | "basketball" | "athletics" | "chess" | "yoga";
}

export interface CulturalDiscipline {
  id: string;
  name: string;
  description: string;
  icon: "music" | "dance" | "drama" | "art";
}

export interface PastEventCard {
  id: string;
  title: string;
  category: Exclude<EventCategory, "All">;
  image: string;
  imageAlt: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  "All",
  "Sports",
  "Cultural",
  "Academic",
  "Festivals",
  "Competitions",
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "childrens-day",
    month: "NOV",
    day: "14",
    isoDate: "20261114",
    title: "Children's Day",
    location: "Main Campus Lawn",
    category: "Cultural",
    summary: "Joyful performances, games, and student-led celebrations across the campus.",
  },
  {
    id: "science-exhibition",
    month: "NOV",
    day: "28",
    isoDate: "20261128",
    title: "Science Exhibition",
    location: "STEM & Innovation Block",
    category: "Academic",
    summary: "Hands-on models, robotics demos, and inquiry showcases by students.",
  },
  {
    id: "annual-day",
    month: "DEC",
    day: "12",
    isoDate: "20261212",
    title: "Annual Day",
    location: "Raynott Auditorium",
    category: "Cultural",
    summary: "Evening stage showcase celebrating music, dance, theatre, and student milestones.",
  },
  {
    id: "ptm",
    month: "DEC",
    day: "20",
    isoDate: "20261220",
    title: "Parent-Teacher Meeting",
    location: "Respective Classrooms",
    category: "Academic",
    summary: "One-on-one progress conversations between families and class mentors.",
  },
  {
    id: "republic-day",
    month: "JAN",
    day: "26",
    isoDate: "20270126",
    title: "Republic Day",
    location: "School Parade Ground",
    category: "Festivals",
    summary: "Morning flag hoisting, march-past, and patriotic cultural presentations.",
  },
  {
    id: "sports-day",
    month: "FEB",
    day: "07",
    isoDate: "20270207",
    title: "Sports Day",
    location: "Athletics Stadium",
    category: "Sports",
    summary: "Track events, relays, house marches, and inter-house championship finals.",
  },
  {
    id: "math-science-olympiad",
    month: "FEB",
    day: "19",
    isoDate: "20270219",
    title: "Inter-School Olympiad",
    location: "Examination Hall & STEM Labs",
    category: "Competitions",
    summary: "Regional quiz, mathematics, and science problem-solving rounds.",
  },
  {
    id: "founders-robotics-cup",
    month: "MAR",
    day: "06",
    isoDate: "20270306",
    title: "Robotics Challenge",
    location: "STEM & Innovation Block",
    category: "Competitions",
    summary: "Team-built prototypes tackling practical design and coding tasks.",
  },
];

export const ANNUAL_CALENDAR_HIGHLIGHTS: AnnualHighlight[] = [
  { month: "June", highlight: "School Reopening & Orientation Week" },
  { month: "July", highlight: "Investiture Ceremony & Eco Club Drive" },
  { month: "August", highlight: "Independence Day & Literary Week" },
  { month: "September", highlight: "Teachers' Day & Inter-House Debate" },
  { month: "October", highlight: "Term 1 Assessments & Dussehra Break" },
  { month: "November", highlight: "Children's Day & Science Exhibition", accent: true },
  { month: "December", highlight: "Annual Day & Winter PTM", accent: true },
  { month: "Jan – Mar", highlight: "Republic Day, Sports Day & Graduation" },
];

export const SPORTS_DISCIPLINES: SportDiscipline[] = [
  {
    id: "cricket",
    name: "Cricket",
    note: "Under-14 District Champions 2026; turf practice nets.",
    icon: "cricket",
  },
  {
    id: "football",
    name: "Football",
    note: "Inter-School Cup Runners-Up; floodlit turf field.",
    icon: "football",
  },
  {
    id: "basketball",
    name: "Basketball",
    note: "Zonal Girls & Boys Semifinalists; indoor court.",
    icon: "basketball",
  },
  {
    id: "athletics",
    name: "Athletics",
    note: "8 State Track & Field Medals across 100m and relay.",
    icon: "athletics",
  },
  {
    id: "chess",
    name: "Chess",
    note: "3 FIDE-rated student players; weekly strategy club.",
    icon: "chess",
  },
  {
    id: "yoga",
    name: "Yoga",
    note: "Morning mindfulness and national yoga olympiad finalists.",
    icon: "yoga",
  },
];

export const CULTURAL_DISCIPLINES: CulturalDiscipline[] = [
  {
    id: "music",
    name: "Music",
    description: "Classical vocal, choir, keyboard, guitar, and percussion.",
    icon: "music",
  },
  {
    id: "dance",
    name: "Dance",
    description: "Bharatanatyam, folk, and contemporary choreography.",
    icon: "dance",
  },
  {
    id: "drama",
    name: "Drama",
    description: "Stagecraft, elocution, and annual theatre productions.",
    icon: "drama",
  },
  {
    id: "art-exhibitions",
    name: "Art exhibitions",
    description: "Painting, sculpture, and student gallery showcases.",
    icon: "art",
  },
];

export const OLYMPIAD_TRACKS = [
  "National Science Olympiad",
  "Mathematics Olympiad",
  "Spelling Bee",
  "Model United Nations (MUN)",
  "Inter-School Robotics Challenge",
];

export const PAST_EVENTS: PastEventCard[] = [
  {
    id: "annual-cultural-showcase",
    title: "Annual Cultural Showcase",
    category: "Cultural",
    image: "/images/activities-arts.jpg",
    imageAlt: "Students performing during the Annual Cultural Showcase (placeholder photograph)",
  },
  {
    id: "inter-house-athletics",
    title: "Inter-House Athletics Meet",
    category: "Sports",
    image: "/images/infra-sports.jpg",
    imageAlt: "Students competing outdoors during the Inter-House Athletics Meet (placeholder photograph)",
  },
  {
    id: "stem-innovation-fair",
    title: "STEM Innovation Fair",
    category: "Academic",
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Students presenting robotics projects at the STEM Innovation Fair (placeholder photograph)",
  },
  {
    id: "founders-day",
    title: "Founders' Day Celebration",
    category: "Festivals",
    image: "/images/hero-campus.jpg",
    imageAlt: "Campus courtyard during Founders' Day Celebration (placeholder photograph)",
  },
];
