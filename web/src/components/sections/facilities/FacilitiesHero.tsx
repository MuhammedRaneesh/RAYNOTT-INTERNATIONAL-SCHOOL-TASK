import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CheckCircle2Icon, ChevronRightIcon } from "lucide-react";
import { FACILITIES_HERO_HIGHLIGHTS } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function FacilitiesHero() {
  return (
    <section className="relative bg-mist border-b border-line pt-5 pb-10 lg:pt-6 lg:pb-12 overflow-x-clip">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <ChevronRightIcon className="size-3.5 opacity-60" />
              <span className="font-semibold text-primary" aria-current="page">
                Facilities
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-primary">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              Our Campus &amp; Facilities
            </p>

            <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-dark text-balance">
              An Inspiring Environment for Learning, Discovery &amp; Growth
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-muted-foreground max-w-[54ch] text-pretty">
              At Raynott International School, we believe that a great learning environment extends beyond the classroom. Our campus brings together thoughtfully designed learning spaces, sports facilities, creative environments, and student-support resources to encourage every learner to explore their potential.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <a href="#academic-facilities">Explore Our Facilities</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <Link href="/admissions/visit">Book a Campus Visit</Link>
              </Button>
            </div>

            <ul className="border-t border-line pt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-semibold text-dark">
              {FACILITIES_HERO_HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_20px_44px_-22px_rgba(27,22,80,0.22)]">
              <Image
                src="/images/hero-campus.jpg"
                alt="School campus courtyard and student learning environment (placeholder photograph)"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mt-3 sm:mt-0 sm:absolute sm:-left-4 sm:bottom-5 rounded-card border border-line bg-white px-4 py-3 shadow-md">
              <p className="font-display text-[14.5px] font-bold text-dark leading-tight">
                Holistic Campus Spaces
              </p>
              <p className="text-[12px] text-muted-foreground">
                Academics, sports, arts &amp; care
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
