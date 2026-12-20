import Image from "next/image";
import React from "react";
import { CREATIVE_FACILITIES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { FacilityIcon } from "./FacilityIcon";

export function CreativeFacilities() {
  const available = CREATIVE_FACILITIES.filter((item) => item.available);
  if (available.length === 0) return null;
  const [lead, ...others] = available;

  return (
    <section
      id="creative-facilities"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Where Creativity Finds Its Expression
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            We believe every student has unique talents and interests. Creative spaces provide opportunities to explore artistic expression, develop confidence, and discover new abilities beyond academics.
          </p>
        </div>

        {/* Magazine-style asymmetric layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            {lead.image && (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-line bg-mist">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt ?? lead.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-primary">
                {lead.category}
              </span>
              <h3 className="font-display text-[24px] font-bold text-dark">
                {lead.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-muted-foreground max-w-[54ch]">
                {lead.description}
              </p>
            </div>
          </div>

          <ul className="lg:col-span-6 border-t border-line divide-y divide-line">
            {others.map((item) => (
              <li key={item.id} className="py-4.5 flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-btn bg-sky/60 text-dark mt-0.5">
                  <FacilityIcon name={item.icon} className="size-4.5" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-display text-[18px] font-bold text-dark">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
