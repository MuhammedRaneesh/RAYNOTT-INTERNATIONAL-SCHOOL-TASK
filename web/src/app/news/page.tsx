import type { Metadata } from "next";
import { NewsFeedView } from "@/components/sections/news/NewsFeedView";

export const metadata: Metadata = {
  title: "News & Updates | Raynott International School",
  description:
    "Announcements, campus stories, academic notices, achievements, and parent circulars from Raynott International School.",
};

export default function NewsPage() {
  return <NewsFeedView />;
}
