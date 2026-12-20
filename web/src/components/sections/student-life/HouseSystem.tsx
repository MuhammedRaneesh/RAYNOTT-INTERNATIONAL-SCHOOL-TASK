import React from "react";
import { CompassIcon, FlameIcon, ShieldIcon, WindIcon } from "lucide-react";
import { HOUSES, type HouseItem } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const HOUSE_ICONS: Record<HouseItem["icon"], React.ComponentType<{ className?: string }>> = {
  compass: CompassIcon,
  flame: FlameIcon,
  wind: WindIcon,
  shield: ShieldIcon,
};

const HOUSE_STYLES: Record<
  HouseItem["theme"],
  {
    card: string;
    bar: string;
    emblem: string;
    heading: string;
    body: string;
    mottoBox: string;
  }
> = {
  indigo: {
    card: "bg-[#EEF0FF] border-[#C8CEF7]",
    bar: "bg-primary",
    emblem: "bg-primary text-white",
    heading: "text-[#1B1650]",
    body: "text-[#3B3863]",
    mottoBox: "bg-white/75 border-[#C8CEF7] text-[#3A2E9C]",
  },
  orange: {
    card: "bg-[#FFF3E6] border-[#F6CCA0]",
    bar: "bg-accent",
    emblem: "bg-accent text-dark",
    heading: "text-[#5C2B00]",
    body: "text-[#6E441F]",
    mottoBox: "bg-white/80 border-[#F6CCA0] text-[#9A4700]",
  },
  sky: {
    card: "bg-[#EAF3FF] border-[#B8D5FA]",
    bar: "bg-[#2563EB]",
    emblem: "bg-sky text-[#0F315C] border border-[#9EC3F5]",
    heading: "text-[#0F315C]",
    body: "text-[#2E4F7A]",
    mottoBox: "bg-white/80 border-[#B8D5FA] text-[#1D4ED8]",
  },
  midnight: {
    card: "bg-dark border-dark",
    bar: "bg-accent",
    emblem: "bg-white/12 text-white border border-white/20",
    heading: "text-white",
    body: "text-white/80",
    mottoBox: "bg-white/10 border-white/20 text-sky",
  },
};

export function HouseSystem() {
  return (
    <section
      id="house-system"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <p className="text-[12.5px] font-semibold text-primary mb-2">
            The House System
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
            One School. Four Houses. A Shared Spirit.
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
            Our house system encourages teamwork, healthy competition, friendship, and a sense of belonging. Students participate in activities and challenges that bring their house communities together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOUSES.map((house) => {
            const Icon = HOUSE_ICONS[house.icon];
            const style = HOUSE_STYLES[house.theme];

            return (
              <article
                key={house.id}
                className={cn(
                  "flex flex-col h-full overflow-hidden rounded-[16px] border transition-transform duration-200 hover:-translate-y-1",
                  style.card
                )}
              >
                <div className={cn("h-1.5 w-full", style.bar)} aria-hidden="true" />
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-[12px] mb-5",
                      style.emblem
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-6" />
                  </span>

                  <h3 className={cn("font-display text-[21px] font-bold leading-snug", style.heading)}>
                    {house.name}
                  </h3>
                  <p className={cn("mt-2 text-[14.5px] leading-[1.6] flex-1", style.body)}>
                    {house.description}
                  </p>

                  <p
                    className={cn(
                      "mt-5 rounded-[10px] border px-3 py-2 text-[12px] font-medium italic",
                      style.mottoBox
                    )}
                  >
                    &ldquo;{house.motto}&rdquo;
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-[12.5px] text-muted-foreground">
          <span className="font-semibold text-dark">Note:</span> The four house names, mottos, and colour themes are configurable display placeholders and can be updated with the school&apos;s official house identities.
        </p>
      </Container>
    </section>
  );
}
