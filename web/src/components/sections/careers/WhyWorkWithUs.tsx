import React from "react";
import {
  GraduationCapIcon,
  MonitorPlayIcon,
  SmileIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react";
import { WHY_WORK_WITH_US, type CareerBenefit } from "@/lib/careers-data";
import { Container } from "@/components/ui/Container";

const BENEFIT_ICONS: Record<
  CareerBenefit["icon"],
  React.ComponentType<{ className?: string }>
> = {
  school: GraduationCapIcon,
  leadership: UsersIcon,
  classroom: MonitorPlayIcon,
  pay: WalletIcon,
  campus: SmileIcon,
};

export function WhyWorkWithUs() {
  return (
    <section
      id="why-raynott"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Why work with us
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground">
            A collaborative school environment where educators are supported to teach thoughtfully and grow steadily.
          </p>
        </div>

        {/* Open 5-column strip with top accent rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-7">
          {WHY_WORK_WITH_US.map((item) => {
            const Icon = BENEFIT_ICONS[item.icon];
            return (
              <article
                key={item.id}
                className="border-t-2 border-primary/30 pt-4 flex flex-col gap-2.5"
              >
                <span
                  className="inline-flex size-10 items-center justify-center rounded-[10px] bg-mist text-primary"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display text-[17.5px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.58] text-muted-foreground">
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
