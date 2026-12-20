"use client";

import Image from "next/image";
import React, { useState } from "react";
import { FilmIcon, PlayIcon } from "lucide-react";
import { GALLERY_VIDEOS, type GalleryVideo } from "@/lib/gallery-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function GalleryVideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<GalleryVideo | null>(null);

  return (
    <section
      id="campus-videos"
      className="bg-mist py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Videos
            </h2>
            <p className="mt-1.5 text-[15.5px] text-muted-foreground">
              Short films from campus events and student showcases.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_VIDEOS.map((video) => (
            <article
              key={video.id}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-primary/45"
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(video)}
                aria-label={`Play video: ${video.title}`}
                className="relative aspect-video w-full overflow-hidden bg-dark text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Image
                  src={video.thumbnail}
                  alt={video.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <PlayIcon className="size-6 fill-current ml-0.5" />
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 rounded-[8px] bg-dark/90 px-2.5 py-1 text-[12px] font-semibold text-accent tabular-nums">
                  {video.duration}
                </span>
              </button>

              <div className="p-5 flex flex-col gap-1.5 flex-1">
                <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                  {video.title}
                </h3>
                <p className="text-[14px] leading-[1.58] text-muted-foreground">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Dialog
        open={selectedVideo !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedVideo(null);
        }}
      >
        <DialogContent className="sm:max-w-[540px]">
          {selectedVideo && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-[20px] text-dark">
                  {selectedVideo.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedVideo.description} ({selectedVideo.duration})
                </DialogDescription>
              </DialogHeader>

              <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-dark border border-line flex items-center justify-center">
                <Image
                  src={selectedVideo.thumbnail}
                  alt={selectedVideo.alt}
                  fill
                  sizes="500px"
                  className="object-cover opacity-35"
                />
                <div className="relative z-10 flex flex-col items-center gap-2 text-center px-6 text-white">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-white/15 border border-white/25">
                    <FilmIcon className="size-5 text-accent" />
                  </span>
                  <p className="font-display text-[16px] font-bold">
                    Video preview placeholder
                  </p>
                  <p className="text-[13px] text-white/80 max-w-[36ch]">
                    Connect the official school YouTube or Vimeo embed URL in{" "}
                    <code className="font-mono text-[12px] text-sky">gallery-data.ts</code>{" "}
                    to enable playback.
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedVideo(null)}
                >
                  Close preview
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
