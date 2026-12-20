import React from "react";
import { ELIGIBILITY_CRITERIA } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";

export function EligibilityCriteria() {
  return (
    <section
      id="eligibility"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2.5">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Admission Eligibility
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            We welcome applications from students who are ready to learn, explore, and grow in a supportive educational environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-line">
          {ELIGIBILITY_CRITERIA.map((item, idx) => (
            <article
              key={item.title}
              className={`border-b border-line py-7 flex flex-col gap-2.5 ${
                idx % 2 === 0 ? "md:pr-8" : "md:pl-8 md:border-l"
              }`}
            >
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              <h3 className="font-display text-[20px] font-bold text-dark">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink/90 max-w-[54ch]">
                {item.description}
              </p>
              <p className="text-[13px] text-muted-foreground pt-1">
                {item.note}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
