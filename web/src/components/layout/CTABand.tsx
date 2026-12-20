import Link from "next/link";
import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

interface CTABandProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABand({
  title = "Begin Your Child's Journey at Raynott",
  description = "Admissions are open for 2026–27 across Nursery to Grade 12. Book a guided campus tour or submit an online application today.",
  primaryLabel = "Apply for Admission",
  primaryHref = "/admissions/apply",
  secondaryLabel = "Contact Admissions",
  secondaryHref = "/contact",
}: CTABandProps) {
  return (
    <section className="py-14 lg:py-16 bg-primary text-white">
      <Container className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white">
            {title}
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-line/90">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            asChild
            variant="accent"
            size="lg"
            className="h-11 px-6 focus-visible:ring-white focus-visible:ring-offset-primary"
          >
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-6 border-white/35 bg-white/5 text-white hover:bg-white/15 hover:text-white"
          >
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
