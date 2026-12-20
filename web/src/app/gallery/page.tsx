import type { Metadata } from "next";
import { GalleryAlbumView } from "@/components/sections/gallery/GalleryAlbumView";
import { GalleryVideosSection } from "@/components/sections/gallery/GalleryVideosSection";

export const metadata: Metadata = {
  title: "Gallery | Raynott International School",
  description:
    "Explore campus photographs and short films across classrooms, sports, Annual Day, festivals, science fairs, and educational trips at Raynott International School.",
};

export default function GalleryPage() {
  return (
    <>
      <GalleryAlbumView />
      <GalleryVideosSection />
    </>
  );
}
