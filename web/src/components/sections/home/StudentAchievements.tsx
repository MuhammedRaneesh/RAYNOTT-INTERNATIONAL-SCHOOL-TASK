import React from "react";
import { AwardIcon } from "lucide-react";
import { STUDENT_ACHIEVEMENTS } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function StudentAchievements() {
  return (
    <section id="achievements" className="py-16 lg:py-22 bg-dark text-white scroll-mt-28">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl flex flex-col gap-2">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Student Achievements
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-line/85">
              Celebrating national Olympiad honors, debate excellence, robotics innovation, and merit scholarships.
            </p>
          </div>
          <AwardIcon className="size-9 text-accent shrink-0 hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {STUDENT_ACHIEVEMENTS.map((student) => (
            <article
              key={student.name}
              className="py-7 sm:px-5 lg:[&:first-child]:pl-0 lg:[&:last-child]:pr-0 border-b border-white/15 lg:border-b-0 lg:[&:not(:first-child)]:border-l flex flex-col gap-4"
            >
              <div
                className={cn(
                  "flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-white/25 font-display text-[18px] font-bold",
                  student.tone
                )}
                aria-hidden="true"
              >
                {student.initials}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-[19px] font-bold text-white">
                  {student.name}
                </h3>
                <p className="text-[14px] leading-[1.55] text-line/85">
                  {student.achievement}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
