import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ChevronRightIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function AcademicsHero() {
  return (
    <section className="relative bg-gradient-to-b from-mist to-white pt-5 pb-10 lg:pt-6 lg:pb-12 border-b border-line/80 overflow-x-clip">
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
                Academics
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
              Academic Excellence for Every Learner
            </h1>
            <p className="text-[16.5px] sm:text-[18px] leading-[1.65] text-muted-foreground max-w-[54ch] text-pretty">
              Our structured, future-ready curriculum blends strong foundational mastery with inquiry, technology, and personalised guidance across every stage of school life.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <Link href="/academics/pre-primary">Explore Programmes</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <Link href="/academics/curriculum">Academic Features</Link>
              </Button>
              <Link
                href="/academics/calendar"
                className="inline-flex items-center px-2 py-2.5 text-[14.5px] font-bold text-primary underline decoration-primary/40 underline-offset-4 hover:text-dark transition-colors"
              >
                Academic Calendar
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px] lg:max-w-[350px]">
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -top-3 -left-3 w-24 h-28 rounded-t-full border-2 border-primary/25"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -bottom-2.5 -right-2.5 size-3.5 rounded-full bg-accent"
              />
              <div className="relative aspect-[3/4] w-full rounded-t-full overflow-hidden border border-line bg-white shadow-[0_20px_44px_-22px_rgba(27,22,80,0.25)]">
                <Image
                  src="/images/prog-senior.jpg"
                  alt="Students engaged in collaborative seminar learning at Raynott International School"
                  fill
                  priority
                  sizes="(max-width: 1024px) 330px, 350px"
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
