import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClipboardCheckIcon,
  FilePenLineIcon,
  WalletIcon,
} from "lucide-react";
import { HERO_QUICK_LINKS } from "@/lib/home-data";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

const QUICK_ICON_MAP = {
  "file-pen": FilePenLineIcon,
  "clipboard-check": ClipboardCheckIcon,
  calendar: CalendarIcon,
  wallet: WalletIcon,
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-mist via-mist/40 to-white pt-6 pb-8 lg:pt-8 lg:pb-10 overflow-x-clip border-b border-line/70"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              <span>Admissions open for {SCHOOL_INFO.admissionSession}</span>
              <span className="h-px w-10 bg-primary/30" aria-hidden="true" />
              <span className="text-muted-foreground font-medium">Nursery – Grade 12</span>
            </div>

            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] xl:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-dark text-balance">
              {SCHOOL_INFO.tagline}
            </h1>

            <p className="text-[16.5px] sm:text-[18px] leading-[1.6] text-muted-foreground max-w-[50ch] text-pretty">
              {SCHOOL_INFO.heroQuote}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="accent" size="lg" className="h-11 px-6 text-[14.5px]">
                <Link href="/admissions/apply">Apply for Admission</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6 text-[14.5px]">
                <Link href="/about">Explore Our School</Link>
              </Button>
              <Link
                href="/contact"
                className="inline-flex items-center px-2 py-2.5 text-[14.5px] font-bold text-primary underline decoration-primary/40 underline-offset-4 hover:text-dark hover:decoration-dark transition-colors"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Right Signature Arch Composition */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[470px] xl:max-w-[510px] pb-7 pr-2">
              {/* Thin architectural arch rule */}
              <div
                className="hidden sm:block pointer-events-none absolute -top-3 right-0 w-[268px] xl:w-[290px] h-[345px] xl:h-[372px] rounded-t-full border border-primary/25"
                aria-hidden="true"
              />
              {/* Accent disc */}
              <div
                className="hidden sm:block pointer-events-none absolute top-7 left-10 size-3 rounded-full bg-accent"
                aria-hidden="true"
              />

              {/* Primary Arch Frame */}
              <div className="relative ml-auto w-[265px] sm:w-[300px] xl:w-[324px] aspect-[3/4] rounded-t-full overflow-hidden border border-line bg-mist shadow-[0_24px_50px_-24px_rgba(27,22,80,0.28)]">
                <Image
                  src="/images/hero-campus.jpg"
                  alt="Students walking across the sunlit courtyard of Raynott International School"
                  fill
                  priority
                  sizes="(max-width: 640px) 265px, 324px"
                  className="object-cover"
                />
              </div>

              {/* Left Secondary Arch */}
              <div className="hidden sm:block absolute left-0 top-14 w-[140px] xl:w-[154px] aspect-[3/4] rounded-t-full overflow-hidden border-4 border-white bg-mist shadow-[0_14px_30px_-14px_rgba(27,22,80,0.22)]">
                <Image
                  src="/images/welcome-library.jpg"
                  alt="Students collaborating in the library"
                  fill
                  sizes="154px"
                  className="object-cover"
                />
              </div>

              {/* Bottom Sports Arch */}
              <div className="hidden sm:block absolute left-9 bottom-0 w-[166px] xl:w-[180px] aspect-[4/3] rounded-t-full overflow-hidden border-4 border-white bg-mist shadow-[0_14px_30px_-14px_rgba(27,22,80,0.22)]">
                <Image
                  src="/images/infra-sports.jpg"
                  alt="Students playing basketball outdoors"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              {/* Grounded Admission Open Link Card */}
              <Link
                href="/admissions/apply"
                className="group absolute right-0 bottom-3 bg-white rounded-card border border-line shadow-[0_12px_28px_-12px_rgba(27,22,80,0.2)] pl-4 pr-2.5 py-2 flex items-center gap-3 hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-display text-[14.5px] font-bold text-dark">
                  Admission Open
                </span>
                <span className="flex size-8 items-center justify-center rounded-[8px] bg-accent text-dark transition-transform group-hover:translate-x-0.5">
                  <ArrowRightIcon className="size-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Hairline-Divided Quick Access Dock (replacing noisy floating boxes) */}
        <div
          id="quick-links"
          className="mt-10 lg:mt-12 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-line scroll-mt-28"
        >
          {HERO_QUICK_LINKS.map((item) => {
            const IconComp = QUICK_ICON_MAP[item.icon];
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between gap-3 py-4 lg:px-5 first:lg:pl-0 last:lg:pr-0 hover:bg-mist/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3">
                  <IconComp className="size-4.5 text-primary shrink-0" />
                  <span className="text-[14px] font-semibold text-dark group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                </div>
                <ArrowRightIcon className="size-4 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-primary shrink-0" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
