import React from "react";
import {
  AwardIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckSquareIcon,
  ClipboardListIcon,
  ClockIcon,
  CompassIcon,
  FileCheckIcon,
  FlaskConicalIcon,
  GraduationCapIcon,
  LanguagesIcon,
  LaptopIcon,
  LayersIcon,
  ListIcon,
  MessagesSquareIcon,
  PenLineIcon,
  PuzzleIcon,
  RocketIcon,
  TrendingUpIcon,
  UserIcon,
} from "lucide-react";
import {
  ACADEMIC_FEATURE_GROUPS,
  type FeatureIconKey,
} from "@/lib/academics-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const ICON_MAP: Record<FeatureIconKey, React.ComponentType<{ className?: string }>> = {
  "book-open": BookOpenIcon,
  list: ListIcon,
  layers: LayersIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  "file-check": FileCheckIcon,
  "check-square": CheckSquareIcon,
  clipboard: ClipboardListIcon,
  laptop: LaptopIcon,
  puzzle: PuzzleIcon,
  compass: CompassIcon,
  flask: FlaskConicalIcon,
  user: UserIcon,
  "graduation-cap": GraduationCapIcon,
  rocket: RocketIcon,
  award: AwardIcon,
  languages: LanguagesIcon,
  "pen-line": PenLineIcon,
  "trending-up": TrendingUpIcon,
  "messages-square": MessagesSquareIcon,
};

export function FeatureGrid() {
  return (
    <div id="academic-features" className="scroll-mt-36">
      {/* Intro Heading on Mist */}
      <section className="pt-16 pb-10 lg:pt-20 lg:pb-12 bg-mist border-t border-line/70">
        <Container className="max-w-2xl flex flex-col gap-2.5 ml-0 lg:mx-auto lg:max-w-[1440px]">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Academic features
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-2xl">
            Twenty interconnected practices that keep curriculum delivery clear, engaging, and responsive to every student.
          </p>
        </Container>
      </section>

      {/* 3 Alternating Architectural Feature Bands */}
      {ACADEMIC_FEATURE_GROUPS.map((group) => {
        const isSky = group.surface === "sky";
        const isMist = group.surface === "mist";

        return (
          <section
            key={group.id}
            id={group.id}
            className={cn(
              "py-14 lg:py-20 scroll-mt-36 border-t border-line/60",
              isSky ? "bg-sky/55" : isMist ? "bg-mist" : "bg-white"
            )}
          >
            <Container className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                <h3 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-dark">
                  {group.title}
                </h3>
                <p className="text-[14.5px] text-dark/75 max-w-md">
                  {group.subtitle}
                </p>
              </div>

              <div
                className={cn(
                  "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t",
                  isSky ? "border-primary/20" : "border-line"
                )}
              >
                {group.items.map((item) => {
                  const IconComp = ICON_MAP[item.icon];
                  return (
                    <article
                      key={item.label}
                      className={cn(
                        "py-6 pr-5 lg:px-5 lg:[&:nth-child(4n+1)]:pl-0 lg:[&:nth-child(4n)]:pr-0 border-b lg:[&:not(:nth-child(4n+1))]:border-l flex flex-col gap-2.5",
                        isSky ? "border-primary/20" : "border-line"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-9 items-center justify-center rounded-btn",
                          isSky
                            ? "bg-white text-primary"
                            : "bg-primary/10 text-primary"
                        )}
                      >
                        <IconComp className="size-4.5" />
                      </span>
                      <h4 className="font-display text-[17px] font-bold leading-snug text-dark">
                        {item.label}
                      </h4>
                      <p className="text-[13.5px] leading-[1.5] text-muted-foreground">
                        {item.note}
                      </p>
                    </article>
                  );
                })}
              </div>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
