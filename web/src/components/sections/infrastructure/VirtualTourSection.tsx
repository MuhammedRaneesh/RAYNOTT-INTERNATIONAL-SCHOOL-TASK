"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { PlayIcon, VideoIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function VirtualTourSection() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="virtual-tour"
      className="py-11 lg:py-14 bg-dark text-white scroll-mt-32"
    >
      <Container className="max-w-5xl flex flex-col items-center text-center gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            Experience Raynott Campus
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-line/85">
            Preview our campus walkthrough or book an in-person guided visit with our admissions team.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Preview virtual campus tour"
          className="group relative w-full aspect-video overflow-hidden rounded-[18px] border border-white/15 bg-black flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <Image
            src="/images/activities-arts.jpg"
            alt="Virtual campus tour preview frame"
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="relative flex size-16 sm:size-20 items-center justify-center rounded-full bg-accent text-dark shadow-xl transition-transform duration-200 group-hover:scale-105">
            <PlayIcon className="size-7 sm:size-8 fill-dark ml-0.5" />
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button
            type="button"
            variant="accent"
            size="lg"
            className="h-11 px-6 focus-visible:ring-white focus-visible:ring-offset-dark"
            onClick={() => setOpen(true)}
          >
            Take the virtual tour
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-6 border-white/35 bg-white/5 text-white hover:bg-white/15 hover:text-white"
          >
            <Link href="/admissions/visit">Book a campus visit</Link>
          </Button>
        </div>
      </Container>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl top-[20%]">
          <DialogHeader>
            <DialogTitle>Virtual Campus Tour</DialogTitle>
            <DialogDescription>
              Embed your official Raynott campus walkthrough video (YouTube, Vimeo, or 360° tour) here once ready.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-[12px] border border-dashed border-outline bg-mist p-10 flex flex-col items-center text-center gap-3">
            <VideoIcon className="size-9 text-primary" />
            <p className="font-display text-[17px] font-bold text-dark">
              Walkthrough video not uploaded yet
            </p>
            <p className="text-[13.5px] text-muted-foreground max-w-sm">
              In the meantime, schedule an in-person tour to visit our classrooms, labs, library, and sports grounds.
            </p>
            <Button asChild variant="accent" size="default" className="mt-1">
              <Link href="/admissions/visit" onClick={() => setOpen(false)}>
                Book a Campus Visit
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
