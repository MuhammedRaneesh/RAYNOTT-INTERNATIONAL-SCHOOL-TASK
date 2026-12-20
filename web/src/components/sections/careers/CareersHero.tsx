import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ChevronRightIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function CareersHero() {
  return (
    <section className="bg-mist border-b border-line pt-5 pb-10 lg:pt-6 lg:pb-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRightIcon className="size-3.5 opacity-60" />
                  <span className="font-semibold text-primary" aria-current="page">
                    Careers
                  </span>
                </li>
              </ol>
            </nav>

            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
              Teach, lead and grow at Raynott
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-[1.64] text-muted-foreground max-w-[54ch] text-pretty">
              We are looking for teachers and staff who love children, enjoy learning and want to do their best work.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <a href="#open-positions">View open positions</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <a href="#apply-form">Apply now</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[16px] border-4 border-white bg-white shadow-[0_20px_44px_-22px_rgba(27,22,80,0.22)]">
              <Image
                src="/images/prog-senior.jpg"
                alt="Educators and students in a bright Raynott classroom (placeholder photograph)"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
