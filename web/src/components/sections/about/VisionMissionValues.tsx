import React from "react";
import { EyeIcon, FlagIcon } from "lucide-react";
import { CORE_VALUES, PHILOSOPHY_POINTS } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function VisionMissionValues() {
  return (
    <>
      {/* Vision & Mission â€” Two-tone Architectural Split */}
      <section className="py-11 lg:py-14 bg-mist">
        <Container className="flex flex-col gap-16">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-[18px] overflow-hidden border border-line">
            <article
              id="vision"
              className="bg-dark text-white p-8 sm:p-10 lg:p-12 flex flex-col gap-5 scroll-mt-36"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-btn bg-accent text-dark">
                  <EyeIcon className="size-5" />
                </span>
                <span className="h-[2px] w-16 bg-accent/80" aria-hidden="true" />
              </div>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold">
                Our Vision
              </h2>
              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.68] text-line/95 max-w-[46ch]">
                To create an inspiring educational environment where every student develops knowledge, confidence, leadership and a passion for lifelong learning.
              </p>
            </article>

            <article
              id="mission"
              className="bg-sky text-dark p-8 sm:p-10 lg:p-12 flex flex-col gap-5 scroll-mt-36"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-btn bg-primary text-white">
                  <FlagIcon className="size-5" />
                </span>
                <span className="h-[2px] w-16 bg-primary/50" aria-hidden="true" />
              </div>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold">
                Our Mission
              </h2>
              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.68] text-dark/90 max-w-[46ch]">
                To deliver meaningful education through academic excellence, innovation, character development, technology and extracurricular opportunities.
              </p>
            </article>
          </div>

          {/* Core Values â€” Open hairline grid */}
          <div id="values" className="scroll-mt-36">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark mb-8">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
              {CORE_VALUES.map((val) => (
                <article
                  key={val.title}
                  className="border-b border-line py-6 pr-6 lg:px-6 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-2"
                >
                  <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                  <h3 className="font-display text-[20px] font-bold text-dark">
                    {val.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                    {val.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Our Philosophy */}
      <section id="philosophy" className="py-11 lg:py-14 bg-white scroll-mt-36">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Our Philosophy
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground max-w-[44ch]">
              We believe meaningful education balances academic clarity with space to question, experiment, fail safely, and grow into thoughtful human beings.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-line divide-y divide-line">
            {PHILOSOPHY_POINTS.map((point) => (
              <div key={point.title} className="py-6 flex flex-col gap-1.5">
                <h3 className="font-display text-[20px] font-bold text-dark">
                  {point.title}
                </h3>
                <p className="text-[15.5px] leading-[1.65] text-muted-foreground max-w-[58ch]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
