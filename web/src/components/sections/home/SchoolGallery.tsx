"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { GALLERY_PHOTOS } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function SchoolGallery() {
  const [selected, setSelected] = useState<(typeof GALLERY_PHOTOS)[number] | null>(null);

  return (
    <section id="gallery" className="py-16 lg:py-22 bg-mist scroll-mt-28">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            School Gallery
          </h2>
          <Button asChild variant="outline" size="default" className="self-start sm:self-auto shrink-0">
            <Link href="/gallery">View Gallery</Link>
          </Button>
        </div>

        {/* Asymmetric bento editorial gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[180px] sm:auto-rows-[210px]">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? "col-span-2 row-span-2"
                : idx === 5
                  ? "col-span-2"
                  : "col-span-1 row-span-1";
            return (
              <button
                key={photo.label}
                type="button"
                onClick={() => setSelected(photo)}
                className={`group relative ${spanClass} overflow-hidden rounded-[14px] border border-line bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={idx === 0 ? "(max-width: 1024px) 100vw, 680px" : "(max-width: 1024px) 50vw, 340px"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="font-display text-[15px] font-bold text-white">
                    {photo.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </Container>

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl top-[12%]">
          <DialogHeader>
            <DialogTitle>{selected?.label}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-btn bg-mist">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                className="object-cover"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
