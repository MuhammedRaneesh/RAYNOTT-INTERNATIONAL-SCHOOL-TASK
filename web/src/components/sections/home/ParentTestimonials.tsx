import React from "react";
import { PARENT_TESTIMONIALS } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

export function ParentTestimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-22 bg-mist scroll-mt-28">
      <Container>
        <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark mb-10">
          Parent Testimonials
        </h2>

        {/* Calm borderless 3-column editorial quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line border-t border-line">
          {PARENT_TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.author}
              className={`py-8 md:py-9 flex flex-col justify-between gap-6 ${
                idx === 0
                  ? "md:pr-8"
                  : idx === 1
                    ? "md:px-8"
                    : "md:pl-8"
              }`}
            >
              <blockquote className="font-display text-[18.5px] sm:text-[19.5px] font-medium leading-[1.52] text-dark">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-col gap-0.5">
                <span className="text-[14.5px] font-bold text-primary">
                  {t.author}
                </span>
                <span className="text-[13px] text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
