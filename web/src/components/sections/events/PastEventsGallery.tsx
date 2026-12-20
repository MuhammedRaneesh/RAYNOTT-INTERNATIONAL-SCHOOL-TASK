import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { PAST_EVENTS } from "@/lib/events-data";
import { Container } from "@/components/ui/Container";

export function PastEventsGallery() {
  return (
    <section
      id="past-events"
      className="bg-mist py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Past events
            </h2>
            <p className="mt-1.5 text-[15px] text-muted-foreground">
              Highlights from recent campus celebrations and inter-house meets.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-primary hover:text-dark transition-colors"
          >
            <span>View full gallery</span>
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PAST_EVENTS.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-primary/45"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[11.5px] font-semibold text-muted-foreground mb-1">
                  {item.category}
                </p>
                <h3 className="font-display text-[17.5px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <span className="mt-auto pt-2.5 text-[13px] font-semibold text-primary group-hover:underline">
                  View in Gallery
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
