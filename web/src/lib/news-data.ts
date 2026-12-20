export type NewsCategory =
  | "All"
  | "Academics"
  | "Events"
  | "Achievements"
  | "Notices";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<NewsCategory, "All">;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: string[];
  highlights?: string[];
}

export interface SchoolCircular {
  id: string;
  title: string;
  date: string;
  fileSize: string;
  summary: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "All",
  "Academics",
  "Events",
  "Achievements",
  "Notices",
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "district-science-fair",
    title: "Raynott students shine at the district science fair",
    excerpt:
      "Our Grade 8 and Grade 9 innovators earned first place for their solar-powered water filtration prototype and smart classroom energy monitor.",
    category: "Achievements",
    date: "December 14, 2026",
    readTime: "3 min read",
    image: "/images/infra-stem-lab.jpg",
    imageAlt: "Raynott students presenting their science fair prototype (placeholder photograph)",
    featured: true,
    body: [
      "Fourteen student innovators from Grades 8 and 9 represented Raynott International School at the Bengaluru District Science & Innovation Fair this weekend, earning first place in the Sustainable Engineering category.",
      "Guided by our STEM and Robotics faculty, the winning team designed a low-cost, solar-powered greywater filtration unit built for community gardens and rural school campuses. Judges commended the clarity of their prototype testing and real-world cost analysis.",
      "A second Raynott team received a special jury commendation for their smart classroom energy monitor, which uses occupancy sensors to reduce lighting and fan power consumption by up to 32 percent.",
    ],
    highlights: [
      "First place — Sustainable Engineering category (sample showcase)",
      "Special jury commendation for smart classroom energy monitoring",
      "Both prototypes will be displayed during the campus Science Exhibition",
    ],
  },
  {
    slug: "admissions-open-2027-28",
    title: "Admissions open for 2027-28",
    excerpt:
      "Online applications are now invited from Pre-Primary to Grade 11 for the upcoming academic year.",
    category: "Notices",
    date: "December 18, 2026",
    readTime: "2 min read",
    image: "/images/hero-campus.jpg",
    imageAlt: "Students walking across Raynott campus (placeholder photograph)",
    body: [
      "Raynott International School has opened online admission enquiries and applications for the 2027–28 academic year across selected classes from Pre-Primary to Grade 11.",
      "Prospective families can review eligibility guidelines, age criteria, and required documents on the Admissions page before submitting the six-step online application form.",
      "Guided campus tours are available by appointment on weekdays and selected Saturdays through the Admissions Helpdesk.",
    ],
  },
  {
    slug: "winter-vacation-schedule",
    title: "Winter vacation schedule",
    excerpt:
      "School closes for winter break on December 24 and reopens for all grades on January 4.",
    category: "Notices",
    date: "December 15, 2026",
    readTime: "2 min read",
    image: "/images/prog-senior.jpg",
    imageAlt: "Classroom before winter break (placeholder photograph)",
    body: [
      "The school campus will remain closed for winter vacation starting December 24, 2026. Regular classes for all grades will resume on Monday, January 4, 2027.",
      "The admissions and administrative offices will operate on reduced hours during the break. Parents may consult the Parent Corner or email the school office for urgent queries.",
      "Optional holiday reading lists and enrichment activities have been shared through class coordinators.",
    ],
  },
  {
    slug: "annual-day-parent-guide",
    title: "Annual Day: what parents need to know",
    excerpt:
      "Gate timings, auditorium seating, student reporting hours, and parking guidance for families.",
    category: "Events",
    date: "December 10, 2026",
    readTime: "3 min read",
    image: "/images/activities-arts.jpg",
    imageAlt: "Students rehearsing on stage for Annual Day (placeholder photograph)",
    body: [
      "Our Annual Day cultural showcase brings together music, dance, theatre, and visual arts presentations from across Pre-Primary, Primary, Middle, and Senior School.",
      "Parent gates open 45 minutes prior to the scheduled curtain time. Families are requested to carry their digital invitation pass and follow volunteer guidance for smooth entry and seating.",
      "Participating students should report in costume to their assigned green rooms as per the timings shared in the official circular.",
    ],
  },
  {
    slug: "term-2-reading-challenge",
    title: "Term 2 reading challenge begins",
    excerpt:
      "Primary and Middle School learners explore curated global fiction and non-fiction titles.",
    category: "Academics",
    date: "December 05, 2026",
    readTime: "2 min read",
    image: "/images/infra-library.jpg",
    imageAlt: "Reading corner inside Raynott Library (placeholder photograph)",
    body: [
      "The Term 2 Reading Challenge invites students in Primary and Middle School to discover stories across science, world cultures, biography, and classic fiction.",
      "Weekly library hours and peer book circles encourage learners to reflect on what they read, share recommendations, and build expressive writing habits.",
      "Students completing their reading logs will receive participation certificates during the end-of-term assembly.",
    ],
  },
  {
    slug: "u14-basketball-zonals",
    title: "Under-14 basketball team wins zonals",
    excerpt:
      "Raynott's junior squad remained undefeated across five matches in the inter-school cup.",
    category: "Achievements",
    date: "November 29, 2026",
    readTime: "2 min read",
    image: "/images/infra-sports.jpg",
    imageAlt: "Students playing basketball on campus (placeholder photograph)",
    body: [
      "Raynott's Under-14 basketball squad clinched the zonal inter-school championship after remaining undefeated across five consecutive fixtures.",
      "Coaches praised the team's disciplined defence, steady ball movement, and sportsmanship throughout the tournament week.",
      "Morning conditioning and tactical sessions will now continue in preparation for the regional round.",
    ],
  },
  {
    slug: "pre-primary-storytelling-morning",
    title: "Pre-Primary storytelling morning with parents",
    excerpt:
      "Families joined Nursery, LKG, and UKG classrooms for interactive puppetry and read-aloud circles.",
    category: "Events",
    date: "November 21, 2026",
    readTime: "2 min read",
    image: "/images/prog-preprimary.jpg",
    imageAlt: "Pre-primary students enjoying classroom storytelling (placeholder photograph)",
    body: [
      "Parents visited our Pre-Primary wing for a warm morning of read-aloud sessions, puppet theatre, and rhythm games designed to nurture early language joy.",
      "Teachers shared practical ideas for building bedtime reading routines and playful vocabulary conversations at home.",
    ],
  },
  {
    slug: "library-digital-catalogue-launch",
    title: "Updated library catalogue now available on campus",
    excerpt:
      "Students can browse reading shelves, check title availability, and reserve books directly from library kiosks.",
    category: "Academics",
    date: "November 12, 2026",
    readTime: "2 min read",
    image: "/images/welcome-library.jpg",
    imageAlt: "Students exploring resources in the school library (placeholder photograph)",
    body: [
      "The Raynott Library has rolled out an updated digital catalogue allowing students and faculty to search books by topic, grade level, and reading interest.",
      "Librarians are hosting brief orientation sessions for Middle and Secondary learners during regular library periods.",
    ],
  },
];

export const LATEST_CIRCULARS: SchoolCircular[] = [
  {
    id: "winter-break-2026",
    title: "Winter Vacation Circular 2026",
    date: "December 15, 2026",
    fileSize: "PDF placeholder",
    summary: "Holiday dates, reopening schedule, and administrative office timings.",
  },
  {
    id: "annual-day-guidelines",
    title: "Annual Day Parent Guidelines",
    date: "December 10, 2026",
    fileSize: "PDF placeholder",
    summary: "Gate entry timings, seating arrangements, and student pickup instructions.",
  },
  {
    id: "term-2-ptm-schedule",
    title: "Term 2 PTM Slot Schedule",
    date: "December 04, 2026",
    fileSize: "PDF placeholder",
    summary: "Class-wise parent-teacher meeting windows and campus parking notes.",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(currentSlug: string, count = 3): NewsArticle[] {
  return NEWS_ARTICLES.filter((article) => article.slug !== currentSlug).slice(0, count);
}
