import React from "react";
import { ANNUAL_CALENDAR_HIGHLIGHTS } from "@/lib/events-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function AnnualCalendarHighlights() {
  return (
    <section
      id="annual-highlights"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Annual calendar highlights
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground">
            Key milestones across the academic year, from orientation week to graduation.
          </p>
        </div>

        {/* Editorial open grid with hairline top rules instead of uniform boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-7">
          {ANNUAL_CALENDAR_HIGHLIGHTS.map((item) => (
            <div
              key={item.month}
              className={cn(
                "border-t-2 pt-3.5",
                item.accent ? "border-accent" : "border-primary/35"
              )}
            >
              <p className="font-display text-[19px] font-bold text-primary">
                {item.month}
              </p>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-dark">
                {item.highlight}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
