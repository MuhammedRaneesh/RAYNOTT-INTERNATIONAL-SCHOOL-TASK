import React from "react";
import { EyeIcon, FlagIcon } from "lucide-react";
import { VISION_MISSION } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

export function AboutVisionMission() {
  return (
    <section id="about" className="py-16 lg:py-22 bg-mist scroll-mt-28">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            About Our School
          </h2>
          <p className="text-[14.5px] text-muted-foreground max-w-md">
            Guided by clear purpose, intellectual curiosity, and genuine care for every child.
          </p>
        </div>

        {/* High-contrast two-tone architectural split */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[18px] overflow-hidden border border-line">
          {VISION_MISSION.map((item, idx) => {
            const isVision = idx === 0;
            const IconComp = item.icon === "eye" ? EyeIcon : FlagIcon;
            return (
              <article
                key={item.title}
                className={
                  isVision
                    ? "bg-dark text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6"
                    : "bg-sky text-dark p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6"
                }
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        isVision
                          ? "flex size-11 items-center justify-center rounded-btn bg-accent text-dark"
                          : "flex size-11 items-center justify-center rounded-btn bg-primary text-white"
                      }
                    >
                      <IconComp className="size-5" />
                    </span>
                    <span
                      className={
                        isVision
                          ? "h-[2px] w-16 bg-accent/80"
                          : "h-[2px] w-16 bg-primary/50"
                      }
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-[28px] sm:text-[32px] font-bold leading-tight">
                    {item.title}
                  </h3>
                  <p
                    className={
                      isVision
                        ? "text-[16.5px] sm:text-[17.5px] leading-[1.68] text-line/95 max-w-[46ch]"
                        : "text-[16.5px] sm:text-[17.5px] leading-[1.68] text-dark/90 max-w-[46ch]"
                    }
                  >
                    {item.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
