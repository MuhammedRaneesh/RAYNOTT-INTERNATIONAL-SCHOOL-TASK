import Image from "next/image";
import React from "react";
import {
  ActivityIcon,
  CircleDotIcon,
  CrownIcon,
  DumbbellIcon,
  FlameIcon,
  Flower2Icon,
  Music2Icon,
  PaletteIcon,
  SparklesIcon,
  TheaterIcon,
} from "lucide-react";
import {
  CULTURAL_DISCIPLINES,
  SPORTS_DISCIPLINES,
  type CulturalDiscipline,
  type SportDiscipline,
} from "@/lib/events-data";
import { Container } from "@/components/ui/Container";

const SPORT_ICONS: Record<
  SportDiscipline["icon"],
  React.ComponentType<{ className?: string }>
> = {
  cricket: CircleDotIcon,
  football: FlameIcon,
  basketball: DumbbellIcon,
  athletics: ActivityIcon,
  chess: CrownIcon,
  yoga: Flower2Icon,
};

const CULTURAL_ICONS: Record<
  CulturalDiscipline["icon"],
  React.ComponentType<{ className?: string }>
> = {
  music: Music2Icon,
  dance: SparklesIcon,
  drama: TheaterIcon,
  art: PaletteIcon,
};

export function SportsAndCultural() {
  return (
    <section
      id="sports-cultural"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        {/* Sports: Asymmetric photo + ruled discipline roster */}
        <div id="sports" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-32">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Sports
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground max-w-[44ch]">
              Structured coaching across six core disciplines building stamina, sportsmanship, and tournament excellence.
            </p>

            <div className="mt-6 relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-line bg-mist">
              <Image
                src="/images/infra-sports.jpg"
                alt="Students practicing outdoor sports at Raynott campus (placeholder photograph)"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              {SPORTS_DISCIPLINES.map((sport) => {
                const Icon = SPORT_ICONS[sport.icon];
                return (
                  <div
                    key={sport.id}
                    className="flex items-start gap-3.5 border-b border-line py-5"
                  >
                    <span
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-mist border border-line text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                        {sport.name}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.58] text-muted-foreground">
                        {sport.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-[12.5px] text-muted-foreground">
              Sample programme highlights shown as editable placeholders pending official school sports records.
            </p>
          </div>
        </div>

        {/* Cultural: Warm soft-sky poster tiles */}
        <div id="cultural" className="mt-12 pt-11 border-t border-line scroll-mt-32">
          <div className="max-w-2xl mb-7">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Cultural
            </h2>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-muted-foreground">
              Creative expression flourishes through dedicated studios, ensembles, and seasonal showcases.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CULTURAL_DISCIPLINES.map((item) => {
              const Icon = CULTURAL_ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-[16px] bg-sky p-6 border border-[#B8D5FA]"
                >
                  <span
                    className="inline-flex size-11 items-center justify-center rounded-[11px] bg-white/80 text-primary mb-5"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-dark leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.58] text-[#1F3558]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
