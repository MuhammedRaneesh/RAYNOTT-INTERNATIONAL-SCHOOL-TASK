import Image from "next/image";
import React from "react";
import {
  HeartIcon,
  MessageCircleIcon,
  ShieldIcon,
  SunIcon,
} from "lucide-react";
import { WELLBEING_INITIATIVES, type WellbeingItem } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";

const WELLBEING_ICONS: Record<
  WellbeingItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  "message-circle": MessageCircleIcon,
  shield: ShieldIcon,
  sun: SunIcon,
  heart: HeartIcon,
};

export function StudentWellbeing() {
  return (
    <section
      id="student-wellbeing"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/3] lg:aspect-[4/4.3] w-full overflow-hidden rounded-[20px] border border-line bg-mist shadow-[0_18px_40px_-24px_rgba(27,22,80,0.2)]">
              <Image
                src="/images/welcome-library.jpg"
                alt="Students learning in a calm and welcoming school environment (placeholder photograph)"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 text-[12.5px] text-muted-foreground">
              Placeholder image — replace with approved campus wellbeing photography.
            </p>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[12.5px] font-semibold text-primary mb-2">
              Student Wellbeing
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
              Growing with Confidence and Care
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground max-w-[58ch] text-pretty">
              A supportive school environment helps learners feel safe, respected, and encouraged as they grow academically, socially, and emotionally.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {WELLBEING_INITIATIVES.map((item) => {
                const Icon = WELLBEING_ICONS[item.icon];
                return (
                  <article
                    key={item.id}
                    className="rounded-card border border-line bg-mist/55 p-5"
                  >
                    <span
                      className="inline-flex size-10 items-center justify-center rounded-[10px] bg-white border border-line text-primary mb-3.5"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-[18px] font-bold text-dark">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
