import React from "react";
import {
  AwardIcon,
  CompassIcon,
  FlaskConicalIcon,
  LaptopIcon,
  PuzzleIcon,
  UserCheckIcon,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

const ICON_MAP = {
  "user-check": UserCheckIcon,
  puzzle: PuzzleIcon,
  laptop: LaptopIcon,
  compass: CompassIcon,
  flask: FlaskConicalIcon,
  award: AwardIcon,
};

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-22 bg-mist">
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2.5">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Why Choose Our School?
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
            Six pillars that shape daily classroom learning, character, and long-term confidence.
          </p>
        </div>

        {/* Clean open hairline grid (no repetitive shadow boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-line">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComp = ICON_MAP[item.icon];
            return (
              <article
                key={item.title}
                className="border-b border-line py-7 pr-6 lg:px-7 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-3"
              >
                <IconComp className="size-5 text-primary" />
                <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.62] text-muted-foreground max-w-[38ch]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
