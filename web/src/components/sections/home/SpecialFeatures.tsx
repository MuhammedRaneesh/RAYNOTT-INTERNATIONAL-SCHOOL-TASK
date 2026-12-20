import React from "react";
import { CheckIcon } from "lucide-react";
import { SPECIAL_FEATURES } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

export function SpecialFeatures() {
  return (
    <section
      id="features"
      className="py-11 lg:py-14 bg-primary text-white scroll-mt-28"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            Our Special Features
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-line/90 max-w-sm">
            Thoughtful academic support systems built into every school day so no student falls behind or stops growing.
          </p>
        </div>

        <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-white/20">
          {SPECIAL_FEATURES.map((feature) => (
            <li
              key={feature}
              className="border-b border-white/20 py-5 sm:px-5 sm:odd:pl-0 sm:even:border-l flex items-center gap-3.5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-dark">
                <CheckIcon className="size-4 stroke-[2.5]" />
              </span>
              <span className="font-display text-[17.5px] font-semibold leading-snug text-white">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
