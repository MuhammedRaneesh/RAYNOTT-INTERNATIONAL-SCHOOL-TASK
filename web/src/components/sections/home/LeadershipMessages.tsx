import Image from "next/image";
import Link from "next/link";
import React from "react";
import { LEADERSHIP_MESSAGES } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function LeadershipMessages() {
  return (
    <section id="leadership" className="py-16 lg:py-22 bg-white scroll-mt-28">
      <Container>
        <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark mb-10">
          Leadership Messages
        </h2>

        {/* Open editorial split separated by hairline rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-line border-t border-line">
          {LEADERSHIP_MESSAGES.map((leader, idx) => (
            <article
              key={leader.role}
              className={`pt-9 pb-2 lg:pb-0 flex flex-col sm:flex-row gap-7 items-center sm:items-start ${
                idx === 0 ? "lg:pr-10" : "lg:pl-10"
              }`}
            >
              <div className="relative w-36 sm:w-40 shrink-0 aspect-[3/4] rounded-t-full overflow-hidden border border-line bg-mist">
                <Image
                  src={leader.image}
                  alt={`${leader.name}, ${leader.designation}`}
                  fill
                  sizes="160px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between gap-5 h-full text-center sm:text-left">
                <div className="flex flex-col gap-2">
                  <p className="text-[13px] font-semibold text-primary">
                    {leader.role}
                  </p>
                  <blockquote className="font-display text-[19px] sm:text-[20px] font-semibold leading-[1.42] text-dark tracking-[-0.01em]">
                    &ldquo;{leader.quote}&rdquo;
                  </blockquote>
                  <p className="pt-1 text-[14px] text-muted-foreground">
                    <span className="font-semibold text-dark">{leader.name}</span>, {leader.designation}
                  </p>
                </div>
                <div>
                  <Button asChild variant="outline" size="sm" className="h-9 px-4">
                    <Link href={leader.href}>Read Full Message</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
