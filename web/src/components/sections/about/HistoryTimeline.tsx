import Image from "next/image";
import React from "react";
import { HISTORY_TIMELINE } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function HistoryTimeline() {
  return (
    <section id="history" className="py-16 lg:py-24 bg-white scroll-mt-36">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Sticky Intro + Arch Campus Photo */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Our History
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground max-w-[44ch]">
              Since 2001, Raynott International School has grown steadily from a single founding building into a vibrant, future-ready campus trusted by thousands of families.
            </p>
          </div>

          <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-t-full overflow-hidden border border-line bg-mist">
            <Image
              src="/images/welcome-library.jpg"
              alt="Students collaborating inside Raynott International School library"
              fill
              sizes="(max-width: 1024px) 100vw, 360px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: Chronological Timeline */}
        <ol className="lg:col-span-7 border-t border-line divide-y divide-line">
          {HISTORY_TIMELINE.map((milestone) => (
            <li
              key={milestone.year}
              className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
            >
              <span className="sm:col-span-3 font-display text-[28px] sm:text-[32px] font-bold text-primary tabular-nums leading-none">
                {milestone.year}
              </span>
              <div className="sm:col-span-9 flex flex-col gap-1.5">
                <h3 className="font-display text-[20px] font-bold text-dark">
                  {milestone.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-muted-foreground max-w-[54ch]">
                  {milestone.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
