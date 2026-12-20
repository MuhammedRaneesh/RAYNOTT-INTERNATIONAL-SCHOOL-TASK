import Link from "next/link";
import React from "react";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import {
  FOOTER_ADMISSIONS_LINKS,
  FOOTER_COMMUNITY_LINKS,
  FOOTER_SCHOOL_LINKS,
  SCHOOL_INFO,
} from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="h-[3px] w-full bg-gradient-to-r from-primary via-accent to-primary" aria-hidden="true" />

      <Container className="py-12 lg:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">
        <div className="lg:col-span-3 flex flex-col gap-4 pr-0 lg:pr-4">
          <Link
            href="/"
            className="flex items-center gap-3 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <div
              className="relative flex h-10 w-9 shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] bg-white text-primary"
              aria-hidden="true"
            >
              <span className="font-display text-[19px] font-bold leading-none mt-0.5">
                R
              </span>
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[16.5px] font-bold leading-tight text-white">
                {SCHOOL_INFO.name}
              </span>
              <span className="text-[12px] text-line/75">
                {SCHOOL_INFO.tagline}
              </span>
            </div>
          </Link>

          <p className="text-[13.5px] leading-[1.65] text-line/80 max-w-sm">
            {SCHOOL_INFO.heroQuote}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              asChild
              variant="accent"
              size="sm"
              className="focus-visible:ring-white focus-visible:ring-offset-dark"
            >
              <Link href="/admissions/apply">Enquire Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-white/25 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <Link href="/pay-fees">Pay Fees</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="font-display text-[15px] font-semibold text-accent">
            School
          </h3>
          <ul className="flex flex-col gap-2">
            {FOOTER_SCHOOL_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[13.5px] text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="font-display text-[15px] font-semibold text-accent">
            Admissions
          </h3>
          <ul className="flex flex-col gap-2">
            {FOOTER_ADMISSIONS_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[13.5px] text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="font-display text-[15px] font-semibold text-accent">
            Community
          </h3>
          <ul className="flex flex-col gap-2">
            {FOOTER_COMMUNITY_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[13.5px] text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-display text-[15px] font-semibold text-accent">
            Contact
          </h3>
          <div className="flex flex-col gap-2.5 text-[13.5px] leading-[1.55] text-line/85">
            <p className="flex items-start gap-2">
              <MapPinIcon className="size-4 text-accent shrink-0 mt-0.5" />
              <span>{SCHOOL_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="size-4 text-accent shrink-0" />
              <a href="tel:+918041238900" className="hover:text-white transition-colors whitespace-nowrap">
                {SCHOOL_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="size-4 text-accent shrink-0" />
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {SCHOOL_INFO.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <ClockIcon className="size-4 text-accent shrink-0" />
              <span>{SCHOOL_INFO.officeHours}</span>
            </p>
          </div>
        </div>
      </Container>

      <Separator className="bg-primary/70" />

      <Container className="py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-line/80">
        <p>© 2026 Raynott International School. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link href="/login?role=parent" className="hover:text-accent transition-colors">
            Parent Portal
          </Link>
          <Link href="/admissions" className="hover:text-accent transition-colors">
            Admissions Policy
          </Link>
          <Link href="/contact" className="hover:text-accent transition-colors">
            Campus Helpdesk
          </Link>
        </div>
      </Container>
    </footer>
  );
}
