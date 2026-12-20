"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon } from "lucide-react";
import { DAY_TIMELINE } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StudentDayTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(DAY_TIMELINE.length - 1, index));
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 8,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 340;
    const next = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.max(0, Math.min(DAY_TIMELINE.length - 1, next)));
  };

  return (
    <section
      id="student-day"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-primary mb-2">
              <ClockIcon className="size-3.5 text-accent" />
              A Day in Student Life
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
              A Day Filled with Moments That Matter
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
              From the first gathering in the morning to the final activities of the day, every moment offers a chance to learn, connect, and grow.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <span className="text-[12.5px] font-semibold text-muted-foreground mr-2 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(DAY_TIMELINE.length).padStart(2, "0")}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll to previous moment"
              disabled={activeIndex === 0}
              onClick={() => scrollToIndex(activeIndex - 1)}
            >
              <ChevronLeftIcon className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll to next moment"
              disabled={activeIndex >= DAY_TIMELINE.length - 1}
              onClick={() => scrollToIndex(activeIndex + 1)}
            >
              <ChevronRightIcon className="size-4" />
            </Button>
          </div>
        </div>

        {/* Desktop horizontal connected photo-story strip */}
        <div className="hidden lg:block relative">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin]"
          >
            {DAY_TIMELINE.map((moment, idx) => (
              <article
                key={moment.id}
                className="relative flex-none w-[320px] xl:w-[350px] snap-start group"
              >
                {/* Connector track */}
                <div className="relative flex items-center gap-3 mb-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-bold tabular-nums border shrink-0 transition-colors",
                      idx === 0
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-mist text-dark border-line group-hover:border-primary/40"
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-current opacity-80" />
                    {moment.time}
                  </span>
                  <span className="text-[11.5px] font-semibold text-muted-foreground tabular-nums">
                    {String(moment.sequence).padStart(2, "0")}
                  </span>
                  {idx < DAY_TIMELINE.length - 1 && (
                    <span
                      className="flex-1 h-[2px] bg-line group-hover:bg-primary/40 transition-colors"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-line bg-mist mb-4">
                  <Image
                    src={moment.image}
                    alt={moment.imageAlt}
                    fill
                    sizes="350px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="font-display text-[19px] font-bold leading-snug text-dark">
                  {moment.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">
                  {moment.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile & tablet vertical connected timeline */}
        <ol className="lg:hidden relative border-l-2 border-line ml-2.5 pl-6 space-y-8">
          {DAY_TIMELINE.map((moment) => (
            <li key={moment.id} className="relative">
              <span
                className="absolute -left-[33px] top-1 flex size-4 items-center justify-center rounded-full border-2 border-white bg-accent ring-2 ring-line"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="inline-flex items-center rounded-full bg-mist border border-line px-3 py-0.5 text-[12px] font-bold text-primary tabular-nums">
                  {moment.time}
                </span>
                <span className="text-[11.5px] font-semibold text-muted-foreground tabular-nums">
                  Step {String(moment.sequence).padStart(2, "0")}
                </span>
              </div>

              <div className="relative aspect-[16/10] max-w-md w-full overflow-hidden rounded-card border border-line bg-mist mb-3">
                <Image
                  src={moment.image}
                  alt={moment.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover"
                />
              </div>

              <h3 className="font-display text-[18px] font-bold text-dark">
                {moment.title}
              </h3>
              <p className="mt-1 text-[14px] leading-[1.6] text-muted-foreground max-w-[52ch]">
                {moment.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-7 rounded-card bg-mist border border-line px-4 py-2.5 text-[12.5px] text-muted-foreground inline-flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-dark">Note:</span>
          The timings shown above represent an illustrative student schedule and can be updated to reflect the school&apos;s confirmed daily timetable.
        </p>
      </Container>
    </section>
  );
}
