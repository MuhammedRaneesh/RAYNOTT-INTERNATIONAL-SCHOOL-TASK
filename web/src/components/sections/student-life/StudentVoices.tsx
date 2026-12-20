import React from "react";
import { QuoteIcon } from "lucide-react";
import { STUDENT_QUOTES } from "@/lib/student-life-data";
import { Container } from "@/components/ui/Container";

export function StudentVoices() {
  return (
    <section
      id="student-voices"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="max-w-2xl mb-8">
          <p className="text-[12.5px] font-semibold text-primary mb-2">
            Student Voices
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark text-balance">
            Student Voices. Real Experiences.
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted-foreground text-pretty">
            Reflections on clubs, teamwork, friendships, and growing together outside the classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STUDENT_QUOTES.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col h-full rounded-[16px] border border-line bg-mist/55 p-6"
            >
              <QuoteIcon
                className="size-7 text-accent mb-4 shrink-0"
                aria-hidden="true"
              />
              <blockquote className="flex-1 text-[16px] leading-[1.68] text-dark font-medium">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-line flex items-center gap-3">
                <span
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white border border-line font-display text-[13px] font-bold text-primary"
                  aria-hidden="true"
                >
                  SN
                </span>
                <div>
                  <p className="text-[14px] font-bold text-dark">
                    {item.attribution}
                  </p>
                  <p className="text-[12px] text-muted-foreground">
                    Sample quote placeholder
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-[12.5px] text-muted-foreground">
          <span className="font-semibold text-dark">Editorial note:</span> Quotes and attributions shown above are sample layout placeholders awaiting verified student submissions and guardian consent.
        </p>
      </Container>
    </section>
  );
}
