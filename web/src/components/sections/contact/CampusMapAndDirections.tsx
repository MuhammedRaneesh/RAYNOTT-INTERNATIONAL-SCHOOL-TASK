import React from "react";
import {
  BusFrontIcon,
  CarIcon,
  MapPinIcon,
  NavigationIcon,
  TrainFrontIcon,
} from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  HOW_TO_REACH_US,
  type DirectionOption,
} from "@/lib/contact-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

const DIRECTION_ICONS: Record<
  DirectionOption["id"],
  React.ComponentType<{ className?: string }>
> = {
  road: CarIcon,
  bus: BusFrontIcon,
  rail: TrainFrontIcon,
};

export function CampusMapAndDirections() {
  return (
    <section
      id="location"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Find our campus
            </h2>
            <p className="mt-2 inline-flex items-start gap-2 text-[15.5px] leading-[1.58] text-muted-foreground">
              <MapPinIcon className="size-4 text-primary shrink-0 mt-1" />
              <span>{SCHOOL_INFO.address}</span>
            </p>
          </div>

          <Button asChild variant="default" size="lg" className="h-11 px-6 w-fit shrink-0">
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <NavigationIcon className="size-4" />
              <span>Get directions</span>
            </a>
          </Button>
        </div>

        {/* 3. Embedded Map with Address Overlay */}
        <div className="relative overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_12px_34px_-18px_rgba(27,22,80,0.18)]">
          <iframe
            title="Raynott International School Location Map"
            src={GOOGLE_MAPS_EMBED_URL}
            className="h-[340px] sm:h-[420px] w-full border-0 block"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />

          <div className="sm:absolute sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-sm border-t sm:border border-line sm:rounded-[14px] px-5 py-4 sm:max-w-sm shadow-md">
            <p className="font-display text-[17px] font-bold text-dark">
              Raynott International School
            </p>
            <p className="mt-1 text-[13.5px] leading-[1.5] text-muted-foreground">
              {SCHOOL_INFO.address}
            </p>
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline"
            >
              <NavigationIcon className="size-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <p className="mt-3 text-[12.5px] text-muted-foreground">
          <span className="font-semibold text-dark">Map note:</span> Verify that the street address pincode matches your final embedded map pin before launch.
        </p>

        {/* 4. How to Reach Us */}
        <div className="mt-10 pt-8 border-t border-line">
          <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-dark mb-6">
            How to reach us
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-7">
            {HOW_TO_REACH_US.map((option) => {
              const Icon = DIRECTION_ICONS[option.id];
              return (
                <article
                  key={option.id}
                  className="border-t-2 border-primary/35 pt-4 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <span
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-white border border-line text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="size-4.5" />
                    </span>
                    <h4 className="font-display text-[19px] font-bold text-dark">
                      {option.title}
                    </h4>
                  </div>
                  <p className="text-[14.5px] font-semibold text-ink leading-snug">
                    {option.summary}
                  </p>
                  <p className="text-[13.5px] leading-[1.6] text-muted-foreground">
                    {option.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
