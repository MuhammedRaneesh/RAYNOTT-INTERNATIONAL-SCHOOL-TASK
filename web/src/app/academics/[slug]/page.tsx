import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  ClockIcon,
} from "lucide-react";
import {
  ACADEMIC_FEATURE_GROUPS,
  ACADEMIC_PROGRAMMES,
} from "@/lib/academics-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/layout/CTABand";
import { AcademicsNavStrip } from "@/components/sections/academics/AcademicsNavStrip";
import { AcademicCalendarSection } from "@/components/sections/academics/AcademicCalendarSection";

const RESOURCE_SLUGS = ["curriculum", "digital", "support", "calendar"] as const;
const ALL_SLUGS = [
  ...ACADEMIC_PROGRAMMES.map((p) => p.id),
  ...RESOURCE_SLUGS,
];

export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prog = ACADEMIC_PROGRAMMES.find((p) => p.id === slug);
  if (prog) {
    return {
      title: `${prog.title} | Raynott International School`,
      description: prog.description,
    };
  }
  const group = ACADEMIC_FEATURE_GROUPS.find((g) => g.id === slug);
  if (group) {
    return {
      title: `${group.title} | Raynott International School`,
      description: group.subtitle,
    };
  }
  if (slug === "calendar") {
    return {
      title: "Academic Calendar 2026–27 | Raynott International School",
      description: "Key term dates, assessments, breaks, and events for 2026–27.",
    };
  }
  return { title: "Academics | Raynott International School" };
}

export default async function AcademicsSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!ALL_SLUGS.includes(slug)) {
    notFound();
  }

  const progIndex = ACADEMIC_PROGRAMMES.findIndex((p) => p.id === slug);
  if (progIndex !== -1) {
    const prog = ACADEMIC_PROGRAMMES[progIndex];
    const prev = ACADEMIC_PROGRAMMES[progIndex - 1];
    const next = ACADEMIC_PROGRAMMES[progIndex + 1];

    return (
      <>
        <PageHero
          title={prog.title}
          description={`${prog.stageRange} — ${prog.description}`}
          breadcrumbs={[
            { label: "Academics", href: "/academics" },
            { label: prog.title },
          ]}
        />
        <AcademicsNavStrip />

        <section className="py-11 lg:py-14 bg-white min-h-[55vh]">
          <Container className="flex flex-col gap-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-t-full overflow-hidden border border-line bg-mist shadow-sm">
                  <Image
                    src={prog.image}
                    alt={prog.imageAlt}
                    fill
                    priority
                    sizes="360px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-primary">
                  <ClockIcon className="size-4" />
                  <span>{prog.weeklyHours}</span>
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {prog.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-dark">
                      <CheckCircle2Icon className="size-4.5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-line pt-6">
                  <h2 className="font-display text-[22px] font-bold text-dark mb-4">
                    Core Subject Areas
                  </h2>
                  <ul className="divide-y divide-line border-y border-line">
                    {prog.subjects.map((subject) => (
                      <li
                        key={subject}
                        className="py-3 flex items-center gap-3 text-[15px] font-medium text-ink"
                      >
                        <BookOpenIcon className="size-4 text-primary shrink-0" />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-card bg-mist border border-line p-5 text-[14.5px] leading-[1.6] text-ink">
                  <span className="font-bold text-primary">Assessment: </span>
                  {prog.assessmentNote}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button asChild variant="accent" size="lg" className="h-11 px-6">
                    <Link href="/admissions/apply">Apply for this Stage</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-11 px-6">
                    <Link href="/admissions/visit">Book a Campus Visit</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Prev / Next stage navigation */}
            <div className="border-t border-line pt-6 flex items-center justify-between gap-4">
              {prev ? (
                <Link
                  href={`/academics/${prev.id}`}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-primary hover:text-dark transition-colors"
                >
                  <ArrowLeftIcon className="size-4" />
                  <span>{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/academics/${next.id}`}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-primary hover:text-dark transition-colors ml-auto"
                >
                  <span>{next.title}</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              )}
            </div>
          </Container>
        </section>

        <CTABand />
      </>
    );
  }

  if (slug === "calendar") {
    return (
      <>
        <PageHero
          title="Academic Calendar 2026–27"
          description="Plan ahead with term start dates, assessment cycles, mid-term breaks, and annual school showcases."
          breadcrumbs={[
            { label: "Academics", href: "/academics" },
            { label: "Academic Calendar" },
          ]}
        />
        <AcademicsNavStrip />
        <div className="min-h-[55vh]">
          <AcademicCalendarSection />
        </div>
        <CTABand />
      </>
    );
  }

  const group = ACADEMIC_FEATURE_GROUPS.find((g) => g.id === slug);
  if (!group) notFound();

  return (
    <>
      <PageHero
        title={group.title}
        description={group.subtitle}
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: group.title },
        ]}
      />
      <AcademicsNavStrip />
      <section className="py-11 lg:py-14 bg-white min-h-[55vh]">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
            {group.items.map((item) => (
              <article
                key={item.label}
                className="border-b border-line py-7 pr-6 lg:px-7 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-2"
              >
                <span className="size-2.5 rounded-full bg-accent" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-dark">
                  {item.label}
                </h2>
                <p className="text-[15px] leading-[1.6] text-muted-foreground">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CTABand />
    </>
  );
}
