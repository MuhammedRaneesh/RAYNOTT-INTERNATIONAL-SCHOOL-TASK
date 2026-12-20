"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { ArrowRightIcon, BookOpenIcon, CheckCircle2Icon, ClockIcon } from "lucide-react";
import { ACADEMIC_PROGRAMMES, type AcademicProgramme } from "@/lib/academics-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ProgrammeTabs() {
  const [activeId, setActiveId] = useState<string>(ACADEMIC_PROGRAMMES[0].id);
  const [syllabusOpen, setSyllabusOpen] = useState(false);

  // Sync active tab with URL hash so Mega-Menu links open the exact stage directly
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (!hash) return;
      const match = ACADEMIC_PROGRAMMES.find((p) =>
        p.hashAliases.includes(hash)
      );
      if (match) {
        setActiveId(match.id);
        const section = document.getElementById("programmes");
        if (section) {
          requestAnimationFrame(() => {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const current: AcademicProgramme =
    ACADEMIC_PROGRAMMES.find((p) => p.id === activeId) ?? ACADEMIC_PROGRAMMES[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <section
      id="programmes"
      className="py-16 lg:py-24 bg-white scroll-mt-36"
    >
      {/* Invisible alias targets for direct hash links */}
      {ACADEMIC_PROGRAMMES.map((prog) => (
        <span key={prog.id} id={prog.id} className="sr-only" aria-hidden="true" />
      ))}

      <Container className="flex flex-col gap-9">
        <div className="flex flex-col gap-2.5 max-w-2xl">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Our Academic Programmes
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            Select a stage below to explore how our curriculum grows alongside every student from early curiosity to university readiness.
          </p>
        </div>

        {/* 5 Stage Selector Tabs */}
        <div
          role="tablist"
          aria-label="Academic Programmes"
          className="grid grid-cols-2 lg:grid-cols-5 gap-2.5"
        >
          {ACADEMIC_PROGRAMMES.map((prog) => {
            const isSelected = prog.id === activeId;
            return (
              <button
                key={prog.id}
                type="button"
                role="tab"
                id={`tab-${prog.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${prog.id}`}
                onClick={() => handleSelect(prog.id)}
                className={cn(
                  "px-4 py-3 rounded-btn border text-[13px] sm:text-[13.5px] font-bold text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isSelected
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-line bg-white text-ink hover:border-primary/50 hover:text-primary"
                )}
              >
                {prog.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Stage Panel */}
        <div
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          className="rounded-[18px] border border-line bg-mist p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-t-full overflow-hidden border border-line bg-white shadow-[0_18px_40px_-20px_rgba(27,22,80,0.2)]">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 340px, 360px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-[14px] font-bold text-primary">
              {current.stageRange}
            </p>
            <h3 className="font-display text-[28px] sm:text-[34px] font-bold leading-tight tracking-[-0.02em] text-dark">
              {current.title}
            </h3>
            <p className="text-[16px] leading-[1.7] text-ink/90 max-w-[58ch]">
              {current.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                  <CheckCircle2Icon className="size-4.5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-line/80 mt-1">
              <Button
                type="button"
                variant="accent"
                size="lg"
                className="h-11 px-6"
                onClick={() => setSyllabusOpen(true)}
              >
                <span>View Syllabus</span>
                <ArrowRightIcon className="size-4" />
              </Button>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
                <ClockIcon className="size-4 text-primary" />
                {current.weeklyHours}
              </span>
            </div>
          </div>
        </div>
      </Container>

      {/* Syllabus Preview Dialog */}
      <Dialog open={syllabusOpen} onOpenChange={setSyllabusOpen}>
        <DialogContent className="max-w-lg top-[16%]">
          <DialogHeader>
            <div className="mb-1">
              <Badge variant="secondary">{current.stageRange}</Badge>
            </div>
            <DialogTitle>{current.title} — Syllabus Overview</DialogTitle>
            <DialogDescription>
              Core subjects and evaluation pattern for the current academic session.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Core Subject Areas
              </p>
              <ul className="divide-y divide-line border-y border-line">
                {current.subjects.map((subject) => (
                  <li
                    key={subject}
                    className="py-2.5 flex items-center gap-2.5 text-[14px] font-medium text-dark"
                  >
                    <BookOpenIcon className="size-4 text-primary shrink-0" />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-btn bg-mist border border-line px-4 py-3 text-[13.5px] leading-[1.55] text-ink">
              <span className="font-bold text-primary">Assessment: </span>
              {current.assessmentNote}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
