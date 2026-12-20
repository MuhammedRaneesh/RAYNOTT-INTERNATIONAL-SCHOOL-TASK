import React from "react";
import { AwardIcon } from "lucide-react";
import {
  ABOUT_ACHIEVEMENT_LIST,
  ABOUT_ACHIEVEMENT_STATS,
} from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function AboutAchievements() {
  return (
    <section
      id="achievements"
      className="py-16 lg:py-24 bg-dark text-white scroll-mt-36"
    >
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl flex flex-col gap-2">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Our Achievements
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-line/85">
              Academic distinctions, innovation awards, and athletic milestones earned by Raynott students.
            </p>
          </div>
          <AwardIcon className="size-9 text-accent shrink-0 hidden sm:block" />
        </div>

        {/* Stats Row */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 border-y border-white/15 py-8">
          {ABOUT_ACHIEVEMENT_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1.5">
              <dt className="order-2 text-[13.5px] leading-[1.45] text-line/85 max-w-[22ch]">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-[32px] sm:text-[38px] font-bold leading-none text-accent tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Highlights Ledger */}
        <div className="divide-y divide-white/15">
          {ABOUT_ACHIEVEMENT_LIST.map((item) => (
            <article
              key={item.title}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <span className="md:col-span-2 font-display text-[15px] font-bold text-accent tabular-nums">
                {item.year}
              </span>
              <h3 className="md:col-span-5 font-display text-[19px] font-bold text-white leading-snug">
                {item.title}
              </h3>
              <p className="md:col-span-5 text-[14.5px] leading-[1.6] text-line/85">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
