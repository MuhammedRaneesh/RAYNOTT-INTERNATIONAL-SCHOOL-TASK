import Image from "next/image";
import React from "react";
import { SAFETY_FEATURES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { FacilityIcon } from "./FacilityIcon";

export function SafetyFacilities() {
  const items = SAFETY_FEATURES.filter((item) => item.available);

  return (
    <section
      id="safety-security"
      className="py-11 lg:py-14 bg-dark text-white scroll-mt-32"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              A Safe and Supportive School Environment
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-line/85">
              Student safety is an important part of a positive learning environment. School safety procedures and campus management practices are intended to support students, staff, and visitors throughout the school day.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-white/15">
            <Image
              src="/images/hero-campus.jpg"
              alt="Organised school campus courtyard and walkway (placeholder image)"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
          {items.map((item) => (
            <li key={item.id} className="py-4.5 flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-btn bg-white/10 text-accent border border-white/15 mt-0.5">
                <FacilityIcon name={item.icon} className="size-4.5" />
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-display text-[18px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.58] text-line/85">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
