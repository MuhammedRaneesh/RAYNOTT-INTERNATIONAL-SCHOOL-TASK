import Link from "next/link";
import React from "react";
import { ArrowRightIcon, BusIcon } from "lucide-react";
import { TRANSPORTATION_FEATURES } from "@/lib/facilities-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { FacilityIcon } from "./FacilityIcon";

export function Transportation() {
  const items = TRANSPORTATION_FEATURES.filter((item) => item.available);

  return (
    <section
      id="transportation"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-32"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
        {/* Left: Calm Enquiry Panel */}
        <div className="lg:col-span-5 rounded-[18px] bg-sky/70 border border-line p-7 sm:p-8 flex flex-col gap-5">
          <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-white">
            <BusIcon className="size-6" />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Convenient School Transportation
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-dark/85">
              Transportation arrangements can help students and families manage their daily school journey. Explore the available school transportation services and contact the admissions team for route-related information.
            </p>
          </div>
          <div className="pt-1">
            <Button asChild variant="default" size="lg" className="h-11 px-6">
              <Link href="/admissions/helpdesk">
                <span>Enquire About Transportation</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
          </div>
          <p className="text-[12.5px] text-dark/70">
            Route availability, pickup points, and applicable charges are shared directly by the Admissions Office upon confirmation.
          </p>
        </div>

        {/* Right: Hairline Feature List */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-line bg-white rounded-[16px] border overflow-hidden">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className={`p-6 flex flex-col gap-2.5 border-b border-line ${
                idx % 2 === 1 ? "sm:border-l" : ""
              } ${idx >= items.length - 2 ? "sm:border-b-0" : ""}`}
            >
              <span className="flex size-9 items-center justify-center rounded-btn bg-mist text-primary">
                <FacilityIcon name={item.icon} className="size-4.5" />
              </span>
              <h3 className="font-display text-[18.5px] font-bold text-dark">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.58] text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
