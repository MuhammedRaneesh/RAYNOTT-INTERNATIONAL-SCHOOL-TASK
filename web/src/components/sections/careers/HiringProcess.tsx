import React from "react";
import { HIRING_STEPS } from "@/lib/careers-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function HiringProcess() {
  return (
    <section
      id="hiring-process"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Hiring process
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground">
            Four clear stages from submitting your resume to joining our faculty welcome.
          </p>
        </div>

        <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-5 border-l-2 border-line ml-2.5 pl-6 md:border-l-0 md:ml-0 md:pl-0">
          {HIRING_STEPS.map((item, idx) => (
            <li key={item.step} className="relative flex flex-col">
              <span
                className={cn(
                  "md:hidden absolute -left-[33px] top-0.5 size-4 rounded-full ring-4 ring-white",
                  item.highlight ? "bg-accent" : "bg-primary"
                )}
                aria-hidden="true"
              />

              <div className="hidden md:flex items-center gap-3 mb-4">
                <span
                  className={cn(
                    "inline-flex size-9 shrink-0 items-center justify-center rounded-full font-display text-[14px] font-bold tabular-nums",
                    item.highlight
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  {item.step}
                </span>
                {idx < HIRING_STEPS.length - 1 && (
                  <span className="flex-1 h-[2px] bg-line" aria-hidden="true" />
                )}
              </div>

              <div
                className={cn(
                  "flex-1 rounded-card border p-5",
                  item.highlight
                    ? "bg-sky border-[#B8D5FA]"
                    : "bg-mist/60 border-line"
                )}
              >
                <p className="md:hidden text-[11.5px] font-bold text-primary mb-1">
                  Step {item.step}
                </p>
                <h3 className="font-display text-[18.5px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "mt-1.5 text-[14px] leading-[1.58]",
                    item.highlight ? "text-[#1F3558]" : "text-muted-foreground"
                  )}
                >
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
