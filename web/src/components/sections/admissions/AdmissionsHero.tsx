import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CheckCircle2Icon, ChevronRightIcon } from "lucide-react";
import { ADMISSIONS_CONFIG } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function AdmissionsHero() {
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
                Admissions
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-dark shadow-xs">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{ADMISSIONS_CONFIG.statusLabel}</span>
            </div>

            <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
              Begin Your Child&apos;s Journey Towards a Brighter Future
            </h1>

            <p className="text-[16.5px] sm:text-[18px] leading-[1.65] text-muted-foreground max-w-[58ch] text-pretty">
              At Raynott International School, we believe every child deserves an environment that inspires curiosity, builds confidence, and encourages lifelong learning. Discover an educational experience designed to help students grow academically, socially, and personally.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <Link href="/admissions/apply">Apply for Admission</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <Link href="/admissions/procedure">Explore Admission Process</Link>
              </Button>
            </div>

            <ul className="border-t border-line pt-5 mt-1 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium text-ink">
              <li className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 text-primary shrink-0" />
                <span>Academic Year: {ADMISSIONS_CONFIG.academicYear}</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 text-primary shrink-0" />
                <span>{ADMISSIONS_CONFIG.availabilityNote}</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2Icon className="size-4 text-primary shrink-0" />
                <span>{ADMISSIONS_CONFIG.onlineApplicationNote}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px]">
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -top-3 -right-3 w-full h-full rounded-t-full border border-primary/25"
              />
              <div className="relative aspect-[4/5] w-full rounded-t-full overflow-hidden border border-line bg-white shadow-[0_20px_46px_-22px_rgba(27,22,80,0.24)]">
                <Image
                  src="/images/hero-campus.jpg"
                  alt="Students at Raynott International School campus courtyard"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
