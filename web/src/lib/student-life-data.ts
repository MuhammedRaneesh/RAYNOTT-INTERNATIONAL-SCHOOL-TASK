export interface DayMoment {
  id: string;
  sequence: number;
  time: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export type ClubCategory =
  | "All"
  | "STEM & Mind"
  | "Language & Ideas"
  | "Arts & Stage"
  | "Environment";

export type ClubIconKey =
  | "flask"
  | "cpu"
  | "book-open"
  | "message-square"
  | "leaf"
  | "palette"
  | "music"
  | "sparkles"
  | "theater"
  | "help-circle";

export interface ClubItem {
  id: string;
  name: string;
  description: string;
  category: Exclude<ClubCategory, "All">;
  icon: ClubIconKey;
}

export interface LeadershipRole {
  id: string;
  title: string;
  description: string;
}

export interface LeadershipStep {
  step: number;
  title: string;
  description: string;
}

export interface HouseItem {
  id: string;
  name: string;
  description: string;
  motto: string;
  theme: "indigo" | "orange" | "sky" | "midnight";
  icon: "compass" | "flame" | "wind" | "shield";
}

export interface WellbeingItem {
  id: string;
  title: string;
  description: string;
  icon: "message-circle" | "shield" | "sun" | "heart";
}

export interface CommunityActivity {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface StudentQuote {
  id: string;
  quote: string;
  attribution: string;
}

export const DAY_TIMELINE: DayMoment[] = [
  {
    id: "morning-assembly",
    sequence: 1,
    time: "07:45 AM",
    title: "Morning Assembly",
    description:
      "Students begin the day together with morning assembly, announcements, reflections, and shared school moments.",
    image: "/images/hero-campus.jpg",
    imageAlt: "Students gathering in the sunlit campus courtyard (placeholder photo)",
  },
  {
    id: "classroom-learning",
    sequence: 2,
    time: "08:30 AM",
    title: "Classroom Learning",
    description:
      "Interactive lessons, discussions, and collaborative classroom activities help students explore new ideas.",
    image: "/images/prog-senior.jpg",
    imageAlt: "Students participating in interactive classroom learning (placeholder photo)",
  },
  {
    id: "break-time",
    sequence: 3,
    time: "10:30 AM",
    title: "Break Time",
    description:
      "Students take a refreshing break, spend time with friends, and recharge for the rest of the day.",
    image: "/images/prog-preprimary.jpg",
    imageAlt: "Young students interacting happily during a break (placeholder photo)",
  },
  {
    id: "lunch-friendship",
    sequence: 4,
    time: "12:30 PM",
    title: "Lunch & Friendship",
    description:
      "Mealtimes provide opportunities to connect with friends and enjoy time together.",
    image: "/images/welcome-library.jpg",
    imageAlt: "Students sharing time together around bright wooden tables (placeholder photo)",
  },
  {
    id: "clubs-creative",
    sequence: 5,
    time: "02:00 PM",
    title: "Clubs & Creative Activities",
    description:
      "Students explore their interests through science, robotics, music, art, literature, and other activities.",
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Students collaborating on robotics and club projects (placeholder photo)",
  },
  {
    id: "sports-games",
    sequence: 6,
    time: "03:00 PM",
    title: "Sports & Games",
    description:
      "The day continues with physical activities, teamwork, sports, and recreational experiences.",
    image: "/images/infra-sports.jpg",
    imageAlt: "Students enjoying outdoor basketball and athletics (placeholder photo)",
  },
];

export const CLUB_CATEGORIES: ClubCategory[] = [
  "All",
  "STEM & Mind",
  "Language & Ideas",
  "Arts & Stage",
  "Environment",
];

export const CLUBS_LIST: ClubItem[] = [
  {
    id: "science-club",
    name: "Science Club",
    description:
      "Explore scientific ideas through experiments, discoveries, demonstrations, and collaborative projects.",
    category: "STEM & Mind",
    icon: "flask",
  },
  {
    id: "robotics-club",
    name: "Robotics Club",
    description:
      "Discover the world of robotics, logical thinking, basic programming, and creative problem-solving.",
    category: "STEM & Mind",
    icon: "cpu",
  },
  {
    id: "literary-club",
    name: "Literary Club",
    description:
      "Develop reading, writing, storytelling, and communication skills through creative expression.",
    category: "Language & Ideas",
    icon: "book-open",
  },
  {
    id: "debate-club",
    name: "Debate Club",
    description:
      "Build confidence in public speaking, constructive discussions, critical thinking, and presenting ideas.",
    category: "Language & Ideas",
    icon: "message-square",
  },
  {
    id: "eco-club",
    name: "Eco Club",
    description:
      "Encourage environmental awareness through sustainability projects, recycling initiatives, and nature-related activities.",
    category: "Environment",
    icon: "leaf",
  },
  {
    id: "art-club",
    name: "Art Club",
    description:
      "Explore drawing, painting, design, crafts, and different forms of visual creativity.",
    category: "Arts & Stage",
    icon: "palette",
  },
  {
    id: "music-club",
    name: "Music Club",
    description:
      "Discover musical interests through singing, instruments, rhythm, and group performances.",
    category: "Arts & Stage",
    icon: "music",
  },
  {
    id: "dance-club",
    name: "Dance Club",
    description:
      "Express creativity through movement, dance styles, coordination, and group performances.",
    category: "Arts & Stage",
    icon: "sparkles",
  },
  {
    id: "drama-club",
    name: "Drama Club",
    description:
      "Build expression, imagination, confidence, and teamwork through theatre and stage activities.",
    category: "Arts & Stage",
    icon: "theater",
  },
  {
    id: "quiz-club",
    name: "Quiz Club",
    description:
      "Develop curiosity, general knowledge, quick thinking, and teamwork through quizzes and challenges.",
    category: "STEM & Mind",
    icon: "help-circle",
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: "house-captains",
    title: "House Captains",
    description:
      "House Captains help represent their houses, encourage participation in activities, and support teamwork and house spirit.",
  },
  {
    id: "school-prefects",
    title: "School Prefects",
    description:
      "Prefects are student representatives who demonstrate responsibility, positive behaviour, and leadership through their involvement in school life.",
  },
  {
    id: "club-leaders",
    title: "Club Leaders",
    description:
      "Club Leaders encourage participation, help coordinate activities, share ideas, and support fellow students in exploring common interests.",
  },
];

export const LEADERSHIP_STEPS: LeadershipStep[] = [
  {
    step: 1,
    title: "Participation",
    description:
      "Students actively participate in school activities and demonstrate interest.",
  },
  {
    step: 2,
    title: "Responsibility",
    description:
      "Students show commitment, cooperation, and a willingness to contribute.",
  },
  {
    step: 3,
    title: "Selection",
    description:
      "Leadership appointments follow the school's established selection process.",
  },
  {
    step: 4,
    title: "Leadership",
    description:
      "Selected students take on responsibilities and help support their school community.",
  },
];

export const HOUSES: HouseItem[] = [
  {
    id: "indigo-house",
    name: "Indigo House",
    description:
      "Representing determination, focus, and the spirit of discovery.",
    motto: "Motto placeholder — update with official motto",
    theme: "indigo",
    icon: "compass",
  },
  {
    id: "orange-house",
    name: "Orange House",
    description:
      "Celebrating enthusiasm, creativity, and positive energy.",
    motto: "Motto placeholder — update with official motto",
    theme: "orange",
    icon: "flame",
  },
  {
    id: "sky-house",
    name: "Sky House",
    description: "Encouraging curiosity, openness, and teamwork.",
    motto: "Motto placeholder — update with official motto",
    theme: "sky",
    icon: "wind",
  },
  {
    id: "midnight-house",
    name: "Midnight House",
    description:
      "Reflecting resilience, confidence, and responsibility.",
    motto: "Motto placeholder — update with official motto",
    theme: "midnight",
    icon: "shield",
  },
];

export const WELLBEING_INITIATIVES: WellbeingItem[] = [
  {
    id: "counselling-support",
    title: "Counselling Support",
    description:
      "Access to appropriate guidance and supportive conversations can help students navigate personal, social, and academic challenges.",
    icon: "message-circle",
  },
  {
    id: "anti-bullying-policy",
    title: "Anti-Bullying Policy",
    description:
      "Promoting kindness, respect, inclusion, and a safe environment where concerns can be reported and addressed appropriately.",
    icon: "shield",
  },
  {
    id: "mindfulness",
    title: "Mindfulness",
    description:
      "Mindfulness activities can encourage self-awareness, concentration, emotional balance, and positive daily habits.",
    icon: "sun",
  },
  {
    id: "yoga-relaxation",
    title: "Yoga & Relaxation",
    description:
      "Yoga and relaxation activities can support flexibility, calmness, body awareness, and healthy routines.",
    icon: "heart",
  },
];

export const COMMUNITY_ACTIVITIES: CommunityActivity[] = [
  {
    id: "tree-plantation",
    title: "Tree Plantation Drives",
    description:
      "Students take part in environmental activities that encourage responsibility towards nature and greener communities.",
    image: "/images/hero-campus.jpg",
    imageAlt: "Students surrounded by campus greenery (placeholder programme image)",
  },
  {
    id: "food-drives",
    title: "Food Drives",
    description:
      "Community food collection initiatives help students understand the value of sharing, generosity, and supporting people in need.",
    image: "/images/welcome-library.jpg",
    imageAlt: "Students collaborating on a group initiative (placeholder programme image)",
  },
  {
    id: "elders-homes",
    title: "Visits to Elders' Homes",
    description:
      "Meaningful interactions with elderly community members encourage respect, empathy, kindness, and intergenerational connections.",
    image: "/images/activities-arts.jpg",
    imageAlt: "Students participating in a warm community performance (placeholder programme image)",
  },
];

export const STUDENT_QUOTES: StudentQuote[] = [
  {
    id: "voice-1",
    quote:
      "Being part of school clubs has helped me discover new interests and become more confident about sharing my ideas.",
    attribution: "Student Name, Grade [X]",
  },
  {
    id: "voice-2",
    quote:
      "House activities have taught me how to work with others, support my teammates, and enjoy healthy competition.",
    attribution: "Student Name, Grade [X]",
  },
  {
    id: "voice-3",
    quote:
      "I enjoy the opportunities to take part in different activities and make memories with my friends.",
    attribution: "Student Name, Grade [X]",
  },
];
