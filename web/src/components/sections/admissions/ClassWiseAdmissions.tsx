import Link from "next/link";
import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { CLASS_WISE_STAGES } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ClassWiseAdmissions() {
  return (
    <section
      id="classes"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2.5">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Find the Right Learning Stage
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            Explore our academic stages and discover the right learning environment for your child&apos;s educational journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {CLASS_WISE_STAGES.map((stage) => (
            <article
              key={stage.id}
              className="rounded-card border border-line bg-white p-6 flex flex-col justify-between gap-5 h-full"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-primary">
                    {stage.classes}
                  </span>
                  <Badge variant="secondary" className="text-[11px]">
                    {stage.availability}
                  </Badge>
                </div>
                <h3 className="font-display text-[22px] font-bold text-dark">
                  {stage.name}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                  {stage.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-line/70">
                <Button asChild variant="accent" size="sm" className="h-9 px-4">
                  <Link href={`/admissions/apply?stage=${stage.id}`}>
                    Apply Now
                  </Link>
                </Button>
                <Link
                  href={stage.detailsHref}
                  className="inline-flex items-center gap-1 px-2 text-[13.5px] font-bold text-primary hover:text-dark transition-colors"
                >
                  <span>Explore Details</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
