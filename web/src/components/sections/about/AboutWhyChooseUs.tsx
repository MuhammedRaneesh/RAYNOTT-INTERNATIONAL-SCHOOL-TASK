import React from "react";
import { CheckIcon } from "lucide-react";
import { ABOUT_WHY_CHOOSE } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function AboutWhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-16 lg:py-24 bg-mist scroll-mt-36">
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Why Choose Us?
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
            What sets the Raynott experience apart for students and families.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-line">
          {ABOUT_WHY_CHOOSE.map((item) => (
            <article
              key={item.title}
              className="border-b border-line py-6 pr-6 lg:px-6 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-2.5"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white">
                <CheckIcon className="size-4 stroke-[2.5]" />
              </span>
              <h3 className="font-display text-[19px] font-bold text-dark">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
