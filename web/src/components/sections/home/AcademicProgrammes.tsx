import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { ACADEMIC_PROGRAMMES } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function AcademicProgrammes() {
  return (
    <section id="programmes" className="py-16 lg:py-22 bg-white scroll-mt-28">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl flex flex-col gap-2">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Our Academic Programmes
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
              Continuous, age-appropriate pathways from Montessori early years to senior secondary specialization.
            </p>
          </div>
          <Button asChild variant="outline" size="default" className="self-start sm:self-auto shrink-0">
            <Link href="/academics">Explore Curriculum</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          {ACADEMIC_PROGRAMMES.map((prog) => (
            <Link
              key={prog.id}
              href={prog.href}
              className="group flex flex-col justify-between border-b-2 border-line hover:border-accent pb-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-t-[10px]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-mist mb-4">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-[12.5px] font-semibold text-primary">
                  {prog.grades}
                </span>
                <h3 className="mt-1 font-display text-[18px] font-bold text-dark leading-snug group-hover:text-primary transition-colors">
                  {prog.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.52] text-muted-foreground">
                  {prog.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-dark group-hover:text-primary transition-colors">
                <span>View Programme</span>
                <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
