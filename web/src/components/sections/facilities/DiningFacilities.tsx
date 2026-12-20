import Image from "next/image";
import React from "react";
import { DINING_FACILITIES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/card";
import { FacilityIcon } from "./FacilityIcon";

export function DiningFacilities() {
  const items = DINING_FACILITIES.filter((item) => item.available);

  return (
    <section
      id="dining-facilities"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Comfortable Spaces for Everyday School Life
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            Thoughtfully maintained everyday facilities help students enjoy a comfortable and organised school experience throughout the day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden flex flex-col h-full">
              {item.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-mist">
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-primary">
                    {item.category}
                  </span>
                  <FacilityIcon name={item.icon} className="size-4 text-primary" />
                </div>
                <h3 className="font-display text-[18.5px] font-bold text-dark">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.58] text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
