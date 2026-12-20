import Image from "next/image";
import React from "react";
import { SPORTS_FACILITIES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/badge";
import { FacilityIcon } from "./FacilityIcon";

export function SportsFacilities() {
  const available = SPORTS_FACILITIES.filter((item) => item.available);
  if (available.length === 0) return null;
  const [featured, ...others] = available;

  return (
    <section
      id="sports-facilities"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Building Strength, Confidence &amp; Team Spirit
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            Physical education and sports help students develop discipline, teamwork, resilience, and healthy habits. Our sports and recreational spaces are intended to encourage participation, skill development, and an active lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Large Featured Sports Photo */}
          <article className="lg:col-span-6 relative overflow-hidden rounded-[18px] border border-line bg-dark min-h-[300px] lg:min-h-full">
            {featured.image && (
              <Image
                src={featured.image}
                alt={featured.imageAlt ?? featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col justify-end p-6 sm:p-8 text-white gap-2">
              <Badge variant="accent" className="w-fit">
                {featured.category}
              </Badge>
              <h3 className="font-display text-[26px] font-bold leading-tight">
                {featured.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-line/90 max-w-md">
                {featured.description}
              </p>
            </div>
          </article>

          {/* Grid of Supporting Sports Facilities */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border-t border-line bg-white rounded-[16px] overflow-hidden border">
            {others.map((facility, idx) => (
              <article
                key={facility.id}
                className={`p-5 flex flex-col gap-2 border-b border-line ${
                  idx % 2 === 1 ? "sm:border-l" : ""
                } ${idx === others.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-btn bg-mist text-primary">
                    <FacilityIcon name={facility.icon} className="size-4.5" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-primary">
                    {facility.category}
                  </span>
                </div>
                <h3 className="font-display text-[17.5px] font-bold text-dark">
                  {facility.title}
                </h3>
                <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
                  {facility.description}
                </p>
                {facility.note && (
                  <p className="text-[12px] font-medium text-primary pt-0.5">
                    {facility.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
