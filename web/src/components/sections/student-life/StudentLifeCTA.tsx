import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRightIcon, ImagesIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function StudentLifeCTA() {
  return (
    <section
      id="student-life-cta"
      className="bg-white py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[22px] bg-dark border border-dark px-6 py-11 sm:px-10 sm:py-14 lg:px-14">
          <Image
            src="/images/hero-campus.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1376px"
            className="object-cover opacity-25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/85 to-primary/70"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-sky mb-2.5">
                <ImagesIcon className="size-4 text-accent" />
                Campus Gallery
              </p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-white text-balance">
                See What Happens at Raynott
              </h2>
              <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-white/85 max-w-[54ch]">
                Explore moments from classrooms, creative clubs, sporting grounds, and shared campus life across our photo gallery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild variant="accent" size="lg" className="h-12 px-7 text-[15px]">
                <Link href="/gallery">
                  Open the Gallery
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-6 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/admissions/visit">Book a Campus Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
