"use client";

import React, { useState } from "react";
import {
  BookOpenIcon,
  CpuIcon,
  FlaskConicalIcon,
  HelpCircleIcon,
  LeafIcon,
  MessageSquareIcon,
  MusicIcon,
  PaletteIcon,
  SparklesIcon,
  TheaterIcon,
} from "lucide-react";
import {
  CLUB_CATEGORIES,
  CLUBS_LIST,
  type ClubCategory,
  type ClubIconKey,
} from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const CLUB_ICONS: Record<ClubIconKey, React.ComponentType<{ className?: string }>> = {
  flask: FlaskConicalIcon,
  cpu: CpuIcon,
  "book-open": BookOpenIcon,
  "message-square": MessageSquareIcon,
  leaf: LeafIcon,
  palette: PaletteIcon,
  music: MusicIcon,
  sparkles: SparklesIcon,
  theater: TheaterIcon,
  "help-circle": HelpCircleIcon,
};

const CATEGORY_ICON_STYLES: Record<Exclude<ClubCategory, "All">, string> = {
  "STEM & Mind": "bg-[#EEF0FF] text-primary border-[#D8DCFA]",
  "Language & Ideas": "bg-[#EAF3FF] text-[#1D4ED8] border-[#C8DFFF]",
  "Arts & Stage": "bg-[#FFF3E6] text-[#B45309] border-[#FAD8B3]",
  Environment: "bg-[#ECFDF3] text-[#15803D] border-[#C6F0D6]",
};

export function ClubsAndSocieties() {
  const [selectedCategory, setSelectedCategory] = useState<ClubCategory>("All");

  const visibleClubs =
    selectedCategory === "All"
      ? CLUBS_LIST
      : CLUBS_LIST.filter((club) => club.category === selectedCategory);

  return (
    <section
      id="clubs-societies"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold text-primary mb-2">
              Clubs &amp; Societies
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
              Find Your Interest. Discover Your Passion.
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
              Every student has something they love to explore. Our clubs and societies provide opportunities to discover interests, share ideas, develop skills, and work with others.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter clubs by interest area"
            className="flex flex-wrap items-center gap-2"
          >
            {CLUB_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? CLUBS_LIST.length
                  : CLUBS_LIST.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-white text-dark border-line hover:border-primary/50 hover:text-primary"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      isActive ? "text-white/80" : "text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {visibleClubs.map((club) => {
            const Icon = CLUB_ICONS[club.icon];
            const iconStyle = CATEGORY_ICON_STYLES[club.category];

            return (
              <article
                key={club.id}
                className="group flex flex-col rounded-card border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_14px_30px_-18px_rgba(27,22,80,0.2)]"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    className={cn(
                      "inline-flex size-10 items-center justify-center rounded-[10px] border transition-transform duration-200 group-hover:scale-105",
                      iconStyle
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-[11px] font-semibold text-muted-foreground bg-mist border border-line rounded-full px-2.5 py-0.5">
                    {club.category}
                  </span>
                </div>

                <h3 className="font-display text-[18px] font-bold text-dark leading-snug">
                  {club.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.58] text-muted-foreground">
                  {club.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
