import Image from "next/image";
import Link from "next/link";
import React from "react";
import { INFRASTRUCTURE_MOSAIC } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

const ARCH_HEIGHTS = [
  "aspect-[3/4]",
  "aspect-[3/4.35]",
  "aspect-[3/4.6]",
  "aspect-[3/4.35]",
  "aspect-[3/4]",
];

export function InfrastructureMosaic() {
  return (
    <section id="infrastructure" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl flex flex-col gap-2.5">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Modern Infrastructure
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
              Sunlit smart classrooms, specialised science laboratories, a 25,000-volume library, championship grounds, and a 600-seat auditorium.
            </p>
          </div>
          <Button asChild variant="accent" size="lg" className="h-11 px-5 self-start md:self-auto shrink-0">
            <Link href="/infrastructure">Explore Infrastructure</Link>
          </Button>
        </div>

        {/* Staggered architectural arch colonnade */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-5 items-end">
          {INFRASTRUCTURE_MOSAIC.map((item, idx) => (
            <figure
              key={item.label}
              className={`group flex flex-col gap-2.5 ${
                idx === INFRASTRUCTURE_MOSAIC.length - 1
                  ? "col-span-2 md:col-span-1"
                  : ""
              }`}
            >
              <div
                className={`relative w-full ${ARCH_HEIGHTS[idx]} rounded-t-full overflow-hidden border border-line bg-mist`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="font-display text-[14.5px] font-semibold text-dark text-center">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
