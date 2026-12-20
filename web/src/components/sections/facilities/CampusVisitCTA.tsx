import Link from "next/link";
import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function CampusVisitCTA() {
  return (
    <section
      id="campus-visit"
      className="py-11 lg:py-14 bg-primary text-white scroll-mt-32"
    >
      <Container className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
            Experience Our Campus in Person
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-line/90">
            Explore the learning spaces, discover the facilities, and get a closer look at the environment where students learn, create, and grow. We invite parents to visit our campus and experience it firsthand.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            asChild
            variant="accent"
            size="lg"
            className="h-11 px-6 focus-visible:ring-white focus-visible:ring-offset-primary"
          >
            <Link href="/admissions/visit">Book a Campus Visit</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-6 border-white/35 bg-white/5 text-white hover:bg-white/15 hover:text-white"
          >
            <Link href="/admissions/helpdesk">Contact Admissions</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
