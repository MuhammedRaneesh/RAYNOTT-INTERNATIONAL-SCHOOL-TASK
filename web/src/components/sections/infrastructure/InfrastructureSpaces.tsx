import Image from "next/image";
import React from "react";
import { CheckCircle2Icon } from "lucide-react";
import { INFRASTRUCTURE_SPACES } from "@/lib/infrastructure-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function InfrastructureSpaces() {
  return (
    <>
      {INFRASTRUCTURE_SPACES.map((space, idx) => {
        const photoLeft = idx % 2 === 0;
        const isMist = idx % 2 === 1;

        return (
          <section
            key={space.id}
            id={space.id}
            className={cn(
              "py-11 lg:py-14 border-t border-line/60 scroll-mt-32",
              isMist ? "bg-mist" : "bg-white"
            )}
          >
            <Container>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Arch Photograph */}
                <div
                  className={cn(
                    "lg:col-span-5 flex justify-center",
                    !photoLeft && "lg:order-2"
                  )}
                >
                  <div className="relative w-full max-w-[330px] lg:max-w-[360px]">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "hidden sm:block absolute top-4 h-[calc(100%-16px)] w-full rounded-t-full border border-line",
                        photoLeft ? "-left-3" : "-right-3",
                        isMist ? "bg-white/80" : "bg-mist"
                      )}
                    />
                    <div className="relative aspect-[3/4] w-full rounded-t-full overflow-hidden border border-line bg-white shadow-[0_18px_40px_-22px_rgba(27,22,80,0.22)]">
                      <Image
                        src={space.image}
                        alt={space.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 330px, 360px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Content */}
                <div
                  className={cn(
                    "lg:col-span-7 flex flex-col gap-4",
                    !photoLeft && "lg:order-1"
                  )}
                >
                  <p className="text-[13px] font-bold text-primary">
                    {space.shortLabel}
                  </p>
                  <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark text-balance">
                    {space.title}
                  </h2>
                  <p className="text-[16px] sm:text-[17px] leading-[1.68] text-muted-foreground max-w-[54ch] text-pretty">
                    {space.description}
                  </p>
                  <ul className="pt-2 border-t border-line/80 flex flex-col gap-3 max-w-[56ch]">
                    {space.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.55] text-ink"
                      >
                        <CheckCircle2Icon className="size-4.5 text-primary shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Container>
          </section>
        );
      })}
    </>
  );
}
