import React from "react";
import { CALENDAR_MILESTONES } from "@/lib/academics-data";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/badge";

export function AcademicCalendarSection() {
  return (
    <section
      id="calendar"
      className="py-11 lg:py-14 bg-white border-t border-line scroll-mt-36"
    >
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="max-w-xl flex flex-col gap-2">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Academic Calendar 2026â€“27
            </h2>
            <p className="text-[15.5px] text-muted-foreground">
              Key dates across Terms 1 and 2 for assessments, breaks, and major school showcases.
            </p>
          </div>
          <Badge variant="secondary" className="px-3 py-1 text-[12px] self-start sm:self-auto">
            Session 2026â€“27
          </Badge>
        </div>

        <div className="border-t border-line divide-y divide-line">
          {CALENDAR_MILESTONES.map((item) => (
            <div
              key={item.event}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <time className="sm:col-span-3 font-display text-[15px] font-bold text-primary tabular-nums">
                {item.date}
              </time>
              <span className="sm:col-span-2 text-[13px] font-semibold text-muted-foreground">
                {item.term}
              </span>
              <p className="sm:col-span-7 text-[15.5px] font-medium text-dark">
                {item.event}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
