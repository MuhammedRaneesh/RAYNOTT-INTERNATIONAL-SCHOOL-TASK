"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from "lucide-react";
import {
  FACILITIES_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  type GalleryCategory,
} from "@/lib/facilities-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function FacilitiesGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return FACILITIES_GALLERY_ITEMS;
    return FACILITIES_GALLERY_ITEMS.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const activeItem =
    activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const goPrev = () => {
    setActiveIndex((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return (prev - 1 + filtered.length) % filtered.length;
    });
  };

  const goNext = () => {
    setActiveIndex((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return (prev + 1) % filtered.length;
    });
  };

  // Keyboard navigation + body scroll lock while lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  const handleSelectCategory = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setActiveIndex(null);
  };

  return (
    <section
      id="facilities-gallery"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-32"
    >
      <Container className="flex flex-col gap-7">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
            Take a Closer Look at Our Campus
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            Explore the spaces and environments that support learning, creativity, sports, and everyday student life at Raynott International School.
          </p>
          <p className="text-[12.5px] text-muted-foreground">
            Development placeholder imagery — replace with verified Raynott campus photographs before launch.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by facility category"
          className="flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(category)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isSelected
                    ? "border-primary bg-primary text-white"
                    : "border-line bg-white text-ink hover:border-primary/50 hover:text-primary"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-line bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/15 to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[11px] font-semibold text-accent">
                  {item.category}
                </span>
                <span className="font-display text-[14.5px] font-bold leading-snug">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/90 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5 text-[13.5px]">
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11.5px] font-bold text-dark">
                  {activeItem.category}
                </span>
                <span className="font-medium text-line/90">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <XIcon className="size-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-black">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full bg-dark/70 text-white hover:bg-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  >
                    <ChevronLeftIcon className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full bg-dark/70 text-white hover:bg-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  >
                    <ChevronRightIcon className="size-5" />
                  </button>
                </>
              )}
            </div>

            <p className="text-center text-[15px] font-medium text-white">
              {activeItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
