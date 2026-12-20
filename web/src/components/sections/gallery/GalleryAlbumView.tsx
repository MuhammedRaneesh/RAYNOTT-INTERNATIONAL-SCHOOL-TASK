"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  ImagePlusIcon,
  XIcon,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from "@/lib/gallery-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ASPECT_CLASS: Record<"arch" | "landscape" | "square" | "wide", string> = {
  arch: "aspect-[3/4] rounded-t-full",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

export function GalleryAlbumView() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [extraRevealed, setExtraRevealed] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    return GALLERY_PHOTOS.filter((photo) => {
      const matchesCategory =
        activeCategory === "All" || photo.category === activeCategory;
      const isVisible = !photo.extra || extraRevealed || activeCategory !== "All";
      return matchesCategory && isVisible;
    });
  }, [activeCategory, extraRevealed]);

  const hiddenExtraCount = useMemo(() => {
    if (extraRevealed || activeCategory !== "All") return 0;
    return GALLERY_PHOTOS.filter((p) => p.extra).length;
  }, [extraRevealed, activeCategory]);

  const activePhoto =
    activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null || visiblePhotos.length === 0
        ? null
        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === null || visiblePhotos.length === 0
        ? null
        : (prev + 1) % visiblePhotos.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, visiblePhotos.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  return (
    <>
      {/* Hero + Category Tabs */}
      <section className="relative bg-mist border-b border-line pt-5 pb-8 lg:pt-6 lg:pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRightIcon className="size-3.5 opacity-60" />
                <span className="font-semibold text-primary" aria-current="page">
                  Gallery
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-3xl">
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
                Life at Raynott in pictures
              </h1>
              <p className="mt-3 text-[16px] sm:text-[17.5px] leading-[1.62] text-muted-foreground max-w-[56ch] text-pretty">
                Everyday moments of curiosity, teamwork, celebrations, and discovery across our campus.
              </p>
            </div>

            <div className="hidden lg:flex items-end gap-3 shrink-0" aria-hidden="true">
              <span className="w-11 h-16 rounded-t-full border-2 border-primary/25 bg-white/50" />
              <span className="size-3 rounded-full bg-accent mb-1" />
            </div>
          </div>

          {/* Mobile-friendly scrollable category tabs */}
          <div className="mt-7 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none]"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === "All"
                    ? GALLERY_PHOTOS.length
                    : GALLERY_PHOTOS.filter((p) => p.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-btn border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-line bg-white text-dark hover:border-primary/50 hover:text-primary"
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        "text-[11px] tabular-nums",
                        isActive ? "text-white/80" : "text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[12.5px] font-medium text-muted-foreground shrink-0 tabular-nums">
              Showing {visiblePhotos.length} of {GALLERY_PHOTOS.length} photos
            </p>
          </div>
        </Container>
      </section>

      {/* Masonry Photo Grid */}
      <section
        id="photo-album"
        className="bg-white border-b border-line py-10 lg:py-14 scroll-mt-32"
      >
        <Container>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {visiblePhotos.map((photo, idx) => {
              const isArch = photo.aspect === "arch";
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group mb-5 inline-block w-full break-inside-avoid text-left rounded-card border border-line bg-white transition-colors hover:border-primary/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer",
                    isArch ? "p-3" : "overflow-hidden"
                  )}
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-mist",
                      ASPECT_CLASS[photo.aspect]
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className="absolute right-2.5 top-2.5 inline-flex size-8 items-center justify-center rounded-full bg-dark/70 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <ExpandIcon className="size-3.5" />
                    </span>
                  </div>

                  <div
                    className={cn(
                      "flex items-center justify-between gap-3",
                      isArch ? "pt-3 px-1 pb-0.5" : "p-3.5"
                    )}
                  >
                    <span className="text-[14.5px] font-medium text-dark leading-snug">
                      {photo.title}
                    </span>
                    <Badge
                      variant={isArch ? "outline" : "secondary"}
                      className={cn(
                        "rounded-[8px] px-2.5 py-0.5 text-[11.5px]",
                        isArch && "border-sky bg-sky text-dark"
                      )}
                    >
                      {photo.category}
                    </Badge>
                  </div>
                </button>
              );
            })}
          </div>

          {hiddenExtraCount > 0 && (
            <div className="mt-6 flex justify-center">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-11 px-6"
                onClick={() => setExtraRevealed(true)}
              >
                <ImagePlusIcon className="size-4" />
                <span>Load more photos ({hiddenExtraCount})</span>
              </Button>
            </div>
          )}

          <p className="mt-8 text-center text-[12.5px] text-muted-foreground">
            Placeholder campus photography shown for layout review — replace with verified school photographs before launch.
          </p>
        </Container>
      </section>

      {/* Responsive Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex flex-col justify-center bg-dark/95 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="mx-auto mb-3 flex w-full max-w-5xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-[13.5px]">
              <Badge variant="accent" className="px-2.5 py-0.5 text-[11.5px]">
                {activePhoto.category}
              </Badge>
              <span className="font-medium text-white/85 tabular-nums">
                {activeIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white text-dark hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer transition-colors"
            >
              <XIcon className="size-5" />
            </button>
          </div>

          {/* Center Stage */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center gap-3 sm:gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="hidden sm:inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-dark hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer transition-colors"
            >
              <ChevronLeftIcon className="size-5" />
            </button>

            <div className="w-full overflow-hidden rounded-[16px] border border-line/40 bg-white shadow-2xl">
              <div className="relative h-[56vh] sm:h-[64vh] w-full bg-dark">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 920px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 sm:p-5">
                <p className="text-[15px] sm:text-[16px] font-medium text-dark leading-snug">
                  {activePhoto.caption}
                </p>
                <span className="inline-flex w-fit rounded-[8px] bg-sky px-2.5 py-1 text-[12px] font-semibold text-dark shrink-0">
                  {activePhoto.category}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="hidden sm:inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-dark hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer transition-colors"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </div>

          {/* Mobile Thumb-Friendly Controls */}
          <div
            className="sm:hidden mt-4 flex items-center justify-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="inline-flex h-11 px-5 items-center gap-1.5 rounded-full bg-white text-dark text-[13.5px] font-bold hover:bg-accent cursor-pointer"
            >
              <ChevronLeftIcon className="size-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="inline-flex h-11 px-5 items-center gap-1.5 rounded-full bg-white text-dark text-[13.5px] font-bold hover:bg-accent cursor-pointer"
            >
              <span>Next</span>
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
