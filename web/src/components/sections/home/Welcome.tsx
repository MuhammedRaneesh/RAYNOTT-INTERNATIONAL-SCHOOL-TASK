import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

const SCHOOL_METRICS = [
  { value: "25+", label: "Years of academic excellence" },
  { value: "18:1", label: "Student to teacher ratio" },
  { value: "2,400+", label: "Families across Bengaluru" },
];

export function Welcome() {
  return (
    <section id="welcome" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[350px]">
            <div
              className="hidden sm:block absolute -left-3.5 top-5 h-[calc(100%-20px)] w-full rounded-t-full bg-mist border border-line"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] w-full rounded-t-full overflow-hidden border border-line bg-mist shadow-[0_20px_44px_-22px_rgba(27,22,80,0.22)]">
              <Image
                src="/images/welcome-library.jpg"
                alt="Students reading and collaborating in Raynott International School library"
                fill
                sizes="(max-width: 1024px) 350px, 370px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6 items-start">
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-dark text-balance max-w-xl">
            Welcome to Raynott International School
          </h2>
          <p className="text-[16.5px] leading-[1.72] text-muted-foreground max-w-[60ch] text-pretty">
            Raynott International School is committed to providing quality education through innovative teaching methodologies, modern infrastructure and holistic development programmes. We focus on nurturing confident, responsible, creative and independent learners who are prepared to meet the challenges of tomorrow.
          </p>

          {/* Calm editorial metrics row */}
          <dl className="w-full max-w-xl border-t border-line pt-6 grid grid-cols-3 gap-6">
            {SCHOOL_METRICS.map((m) => (
              <div key={m.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[12.5px] leading-[1.35] text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="order-1 font-display text-[26px] sm:text-[30px] font-bold leading-none text-dark tabular-nums">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <Button asChild variant="accent" size="lg" className="h-11 px-6 mt-1">
            <Link href="/about">About Us</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
