import Image from "next/image";
import React from "react";
import { COMMUNITY_ACTIVITIES } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";

export function CommunityService() {
  return (
    <section
      id="community-service"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold text-primary mb-2">
              Community Service
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
              Learning to Make a Difference
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
              Community initiatives encourage empathy, care for the environment, and a sense of shared responsibility beyond the school campus.
            </p>
          </div>
          <p className="text-[12.5px] font-medium text-muted-foreground shrink-0">
            Programme examples &bull; Editable placeholders
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_ACTIVITIES.map((activity) => (
            <article
              key={activity.id}
              className="group flex flex-col overflow-hidden rounded-[16px] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_34px_-20px_rgba(27,22,80,0.2)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                <Image
                  src={activity.image}
                  alt={activity.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-dark border border-line/70">
                  Programme Example
                </span>
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <h3 className="font-display text-[20px] font-bold text-dark leading-snug">
                  {activity.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-muted-foreground">
                  {activity.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
