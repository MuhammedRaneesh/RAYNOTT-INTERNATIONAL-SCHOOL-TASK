import Image from "next/image";
import React from "react";
import { LEADERSHIP_PROFILES } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function LeadershipMessagesSection() {
  return (
    <section className="py-16 lg:py-24 bg-mist">
      <Container className="flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Messages from Our Leadership
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
            Reflections on our educational standards, student wellbeing, and partnership with parents.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-line border-t border-line">
          {LEADERSHIP_PROFILES.map((person, idx) => (
            <article
              key={person.id}
              id={person.id}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-36"
            >
              <div
                className={cn(
                  "lg:col-span-4 flex flex-col items-start gap-4",
                  idx % 2 === 1 && "lg:order-2"
                )}
              >
                {person.image ? (
                  <div className="relative w-full max-w-[260px] aspect-[3/4] rounded-t-full overflow-hidden border border-line bg-white shadow-sm">
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.designation}`}
                      fill
                      sizes="260px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    className={cn(
                      "flex w-full max-w-[260px] aspect-[3/4] rounded-t-full items-center justify-center border border-line font-display text-[64px] font-bold shadow-sm",
                      person.tone
                    )}
                    aria-hidden="true"
                  >
                    {person.initials}
                  </div>
                )}

                <div>
                  <p className="font-display text-[20px] font-bold text-dark">
                    {person.name}
                  </p>
                  <p className="text-[13.5px] font-medium text-primary">
                    {person.designation}
                  </p>
                </div>
              </div>

              <div
                className={cn(
                  "lg:col-span-8 flex flex-col gap-5 lg:pt-4",
                  idx % 2 === 1 && "lg:order-1"
                )}
              >
                <p className="text-[13.5px] font-bold text-primary">
                  {person.role}
                </p>
                <blockquote className="font-display text-[23px] sm:text-[27px] font-semibold leading-[1.35] text-dark tracking-[-0.015em] max-w-[34ch]">
                  &ldquo;{person.quote}&rdquo;
                </blockquote>
                <div className="flex flex-col gap-4 max-w-[62ch]">
                  {person.paragraphs.map((para) => (
                    <p
                      key={para}
                      className="text-[15.5px] leading-[1.72] text-muted-foreground"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
