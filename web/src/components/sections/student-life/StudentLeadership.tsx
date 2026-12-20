import Image from "next/image";
import React from "react";
import { AwardIcon } from "lucide-react";
import { LEADERSHIP_ROLES, LEADERSHIP_STEPS } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";

export function StudentLeadership() {
  return (
    <section
      id="student-leadership"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary mb-2">
              <AwardIcon className="size-3.5 text-accent" />
              Student Council &amp; Leadership
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
              Every Voice Matters. Every Leader Begins Somewhere.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
              Leadership is developed through responsibility, participation, and the confidence to make a positive contribution. Student leadership opportunities encourage learners to represent their peers, take initiative, and support the school community.
            </p>

            <div className="mt-6 relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-line bg-mist">
              <Image
                src="/images/prog-senior.jpg"
                alt="Students collaborating on a leadership discussion (placeholder photograph)"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 lg:pt-8">
            {LEADERSHIP_ROLES.map((role, index) => (
              <article
                key={role.id}
                className="flex flex-col sm:flex-row sm:items-start gap-4 rounded-card border border-line bg-mist/60 p-5 sm:p-6 hover:border-primary/40 transition-colors"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white border border-line font-display text-[15px] font-bold text-primary tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-dark leading-snug">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.62] text-muted-foreground max-w-[58ch]">
                    {role.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-line">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-[22px] font-bold text-dark">
              How students become leaders
            </h3>
            <p className="text-[13px] text-muted-foreground">
              Appointments follow the school&apos;s established selection process.
            </p>
          </div>

          {/* Horizontal on desktop, vertical connected timeline on mobile */}
          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5 border-l-2 border-line ml-2.5 pl-6 lg:border-l-0 lg:ml-0 lg:pl-0">
            {LEADERSHIP_STEPS.map((item, idx) => (
              <li key={item.step} className="relative flex flex-col">
                <span
                  className="lg:hidden absolute -left-[33px] top-0.5 size-4 rounded-full bg-primary ring-4 ring-white"
                  aria-hidden="true"
                />

                <div className="hidden lg:flex items-center gap-3 mb-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-[14px] font-bold tabular-nums">
                    {item.step}
                  </span>
                  {idx < LEADERSHIP_STEPS.length - 1 && (
                    <span
                      className="flex-1 h-[2px] bg-line"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <p className="lg:hidden text-[11.5px] font-bold uppercase tracking-[0.06em] text-primary mb-1">
                  Step {item.step}
                </p>
                <h4 className="font-display text-[18px] font-bold text-dark">
                  {item.title}
                </h4>
                <p className="mt-1 text-[14px] leading-[1.6] text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
