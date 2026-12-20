import React from "react";
import {
  GavelIcon,
  MessageSquareTextIcon,
  ShieldCheckIcon,
  ShirtIcon,
} from "lucide-react";
import {
  PARENT_GUIDELINES,
  type ParentGuideline,
} from "@/lib/parent-corner-data";
import { Container } from "@/components/ui/Container";

const GUIDELINE_ICONS: Record<
  ParentGuideline["icon"],
  React.ComponentType<{ className?: string }>
> = {
  gavel: GavelIcon,
  uniform: ShirtIcon,
  forum: MessageSquareTextIcon,
  shield: ShieldCheckIcon,
};

export function ParentGuidelines() {
  return (
    <section
      id="parent-guidelines"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Parent guidelines
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground">
            Core policies that help keep campus mornings calm, respectful, and well coordinated.
          </p>
        </div>

        {/* Open 4-column editorial index with top accent rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-8">
          {PARENT_GUIDELINES.map((item) => {
            const Icon = GUIDELINE_ICONS[item.icon];
            return (
              <article
                key={item.id}
                className="border-t-2 border-primary/35 pt-4 flex flex-col gap-2.5"
              >
                <span
                  className="inline-flex size-10 items-center justify-center rounded-[10px] bg-mist text-primary"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-muted-foreground">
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
