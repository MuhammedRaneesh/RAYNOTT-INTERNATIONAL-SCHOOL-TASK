import Image from "next/image";
import React from "react";
import { ACADEMIC_FACILITIES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/card";
import { FacilityIcon } from "./FacilityIcon";

export function AcademicFacilities() {
  const items = ACADEMIC_FACILITIES.filter((item) => item.available);

  return (
    <section
      id="academic-facilities"
      className="py-11 lg:py-14 bg-white scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Spaces That Make Learning Come Alive
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            Our academic facilities are designed to support curiosity, practical exploration, collaboration, and independent learning. Every learning space should encourage students to ask questions, discover ideas, and develop their knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((facility) => (
            <Card
              key={facility.id}
              className="group overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-[0_14px_30px_-14px_rgba(27,22,80,0.16)]"
            >
              {facility.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                  <Image
                    src={facility.image}
                    alt={facility.imageAlt ?? facility.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="p-5 flex flex-col gap-2.5 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-btn bg-mist text-primary">
                    <FacilityIcon name={facility.icon} className="size-4.5" />
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                    {facility.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                  {facility.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
