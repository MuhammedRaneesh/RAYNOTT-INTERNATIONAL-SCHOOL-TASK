import Image from "next/image";
import React from "react";
import { SPORTS_ACTIVITIES } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

export function SportsActivities() {
  return (
    <section id="sports" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container>
        <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark mb-10">
          Sports &amp; Extracurricular Activities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPORTS_ACTIVITIES.map((item) => (
            <article key={item.title} className="group flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-mist border border-line">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-[18.5px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
