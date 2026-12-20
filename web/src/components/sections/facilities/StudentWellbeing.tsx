import Image from "next/image";
import React from "react";
import { WELLBEING_FACILITIES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { FacilityIcon } from "./FacilityIcon";

export function StudentWellbeing() {
  const items = WELLBEING_FACILITIES.filter((item) => item.available);

  return (
    <section
      id="student-wellbeing"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-32"
    >
      <Container className="flex flex-col gap-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Supporting Every Student, Every Step
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-muted-foreground max-w-[54ch]">
              A positive school experience includes more than academic learning. Student support and wellbeing resources help create an environment where children feel supported, comfortable, and ready to learn.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-line bg-white">
              <Image
                src="/images/welcome-library.jpg"
                alt="Supportive student group learning environment (placeholder image)"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-line">
          {items.map((item) => (
            <article
              key={item.id}
              className="py-6 pr-5 lg:px-5 lg:[&:first-child]:pl-0 lg:[&:last-child]:pr-0 border-b border-line lg:border-b-0 lg:[&:not(:first-child)]:border-l flex flex-col gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-btn bg-white text-primary border border-line">
                <FacilityIcon name={item.icon} className="size-4.5" />
              </span>
              <h3 className="font-display text-[17px] font-bold text-dark leading-snug">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
