import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EyeIcon, FlagIcon } from "lucide-react";
import {
  ABOUT_SLUGS,
  CORE_VALUES,
  LEADERSHIP_PROFILES,
  PHILOSOPHY_POINTS,
  type AboutSlug,
} from "@/lib/about-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/layout/CTABand";
import { AboutNavStrip } from "@/components/sections/about/AboutNavStrip";
import { HistoryTimeline } from "@/components/sections/about/HistoryTimeline";
import { ManagementLeadership } from "@/components/sections/about/ManagementLeadership";
import { AboutAchievements } from "@/components/sections/about/AboutAchievements";
import { AboutWhyChooseUs } from "@/components/sections/about/AboutWhyChooseUs";

const PAGE_META: Record<AboutSlug, { title: string; description: string }> = {
  history: {
    title: "Our History",
    description:
      "Over two decades of thoughtful growth from our founding campus in 2001 to a global innovation hub.",
  },
  vision: {
    title: "Our Vision",
    description:
      "Creating an inspiring environment where every learner builds knowledge, confidence, and a love for lifelong learning.",
  },
  mission: {
    title: "Our Mission",
    description:
      "Delivering meaningful education through academic excellence, innovation, character development, technology, and activities.",
  },
  values: {
    title: "Our Core Values",
    description:
      "Six foundational principles that guide every classroom, team, and relationship at Raynott International School.",
  },
  philosophy: {
    title: "Our Philosophy",
    description:
      "How we balance structured mastery with curiosity, inquiry, and character growth.",
  },
  chairman: {
    title: "Chairman's Message",
    description:
      "A message from Dr. Vikramaditya Sen, Founder & Chairman of Raynott International School.",
  },
  director: {
    title: "Director's Message",
    description:
      "A message from Mr. Rohan Deshpande, Director of Strategy & Academics.",
  },
  principal: {
    title: "Principal's Message",
    description:
      "A welcome note from Dr. Meera Deshmukh, Principal of Raynott International School.",
  },
  leadership: {
    title: "Management & School Leadership",
    description:
      "Meet the academic deans, wing coordinators, and directors guiding Raynott International School.",
  },
  management: {
    title: "Management Team",
    description:
      "Experienced leaders overseeing academics, pastoral care, STEM innovation, and athletics.",
  },
  achievements: {
    title: "Our Achievements",
    description:
      "Academic distinctions, Olympiad honors, robotics awards, and athletic milestones earned by our students.",
  },
  "why-choose-us": {
    title: "Why Choose Us?",
    description:
      "Six reasons families across Bengaluru trust Raynott International School with their children's education.",
  },
};

export function generateStaticParams() {
  return ABOUT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = PAGE_META[slug as AboutSlug];
  if (!info) return { title: "About Us | Raynott International School" };
  return {
    title: `${info.title} | Raynott International School`,
    description: info.description,
  };
}

function SingleLeaderView({ id }: { id: "chairman" | "director" | "principal" }) {
  const person = LEADERSHIP_PROFILES.find((p) => p.id === id);
  if (!person) return null;

  return (
    <section className="py-16 lg:py-24 bg-white min-h-[55vh]">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          {person.image ? (
            <div className="relative w-full max-w-[300px] aspect-[3/4] rounded-t-full overflow-hidden border border-line bg-mist shadow-sm">
              <Image
                src={person.image}
                alt={`${person.name}, ${person.designation}`}
                fill
                priority
                sizes="300px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div
              className={cn(
                "flex w-full max-w-[300px] aspect-[3/4] rounded-t-full items-center justify-center border border-line font-display text-[72px] font-bold shadow-sm",
                person.tone
              )}
              aria-hidden="true"
            >
              {person.initials}
            </div>
          )}
          <div>
            <p className="font-display text-[22px] font-bold text-dark">
              {person.name}
            </p>
            <p className="text-[14px] font-semibold text-primary">
              {person.designation}
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6 lg:pt-4">
          <blockquote className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.3] text-dark tracking-[-0.02em] max-w-[32ch]">
            &ldquo;{person.quote}&rdquo;
          </blockquote>
          <div className="flex flex-col gap-5 max-w-[62ch]">
            {person.paragraphs.map((para) => (
              <p
                key={para}
                className="text-[16.5px] leading-[1.75] text-muted-foreground"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default async function AboutSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!ABOUT_SLUGS.includes(slug as AboutSlug)) {
    notFound();
  }
  const typedSlug = slug as AboutSlug;
  const meta = PAGE_META[typedSlug];

  return (
    <>
      <PageHero
        title={meta.title}
        description={meta.description}
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: meta.title },
        ]}
      />
      <AboutNavStrip />

      {typedSlug === "history" && <HistoryTimeline />}

      {typedSlug === "vision" && (
        <section className="py-16 lg:py-24 bg-white min-h-[50vh]">
          <Container className="flex flex-col gap-12">
            <div className="rounded-[20px] bg-dark text-white p-10 lg:p-14 flex flex-col gap-5 max-w-4xl">
              <span className="flex size-12 items-center justify-center rounded-btn bg-accent text-dark">
                <EyeIcon className="size-6" />
              </span>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-tight">
                To create an inspiring educational environment where every student develops knowledge, confidence, leadership and a passion for lifelong learning.
              </h2>
              <p className="text-[16px] leading-[1.7] text-line/90 max-w-[60ch]">
                Every campus space, academic pathway, and co-curricular programme at Raynott is shaped around nurturing independent, compassionate global citizens.
              </p>
            </div>
          </Container>
        </section>
      )}

      {typedSlug === "mission" && (
        <section className="py-16 lg:py-24 bg-white min-h-[50vh]">
          <Container>
            <div className="rounded-[20px] bg-sky text-dark p-10 lg:p-14 flex flex-col gap-5 max-w-4xl">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-white">
                <FlagIcon className="size-6" />
              </span>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-tight">
                To deliver meaningful education through academic excellence, innovation, character development, technology and extracurricular opportunities.
              </h2>
              <p className="text-[16px] leading-[1.7] text-dark/85 max-w-[60ch]">
                Through small class ratios, experienced mentors, modern digital tools, and open communication with parents, we turn high expectations into everyday habits.
              </p>
            </div>
          </Container>
        </section>
      )}

      {typedSlug === "values" && (
        <section className="py-16 lg:py-24 bg-white min-h-[50vh]">
          <Container>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
              {CORE_VALUES.map((val) => (
                <article
                  key={val.title}
                  className="border-b border-line py-8 pr-6 lg:px-7 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-2.5"
                >
                  <span className="size-2.5 rounded-full bg-accent" aria-hidden="true" />
                  <h2 className="font-display text-[22px] font-bold text-dark">
                    {val.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
                    {val.description}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {typedSlug === "philosophy" && (
        <section className="py-16 lg:py-24 bg-white min-h-[50vh]">
          <Container className="border-t border-line divide-y divide-line max-w-4xl ml-0">
            {PHILOSOPHY_POINTS.map((point) => (
              <div key={point.title} className="py-8 flex flex-col gap-2">
                <h2 className="font-display text-[24px] font-bold text-dark">
                  {point.title}
                </h2>
                <p className="text-[16px] leading-[1.7] text-muted-foreground max-w-[60ch]">
                  {point.description}
                </p>
              </div>
            ))}
          </Container>
        </section>
      )}

      {typedSlug === "chairman" && <SingleLeaderView id="chairman" />}
      {typedSlug === "director" && <SingleLeaderView id="director" />}
      {typedSlug === "principal" && <SingleLeaderView id="principal" />}
      {(typedSlug === "leadership" || typedSlug === "management") && (
        <ManagementLeadership />
      )}
      {typedSlug === "achievements" && <AboutAchievements />}
      {typedSlug === "why-choose-us" && <AboutWhyChooseUs />}

      <CTABand />
    </>
  );
}
