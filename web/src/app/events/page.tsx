import type { Metadata } from "next";
import { EventsInteractiveView } from "@/components/sections/events/EventsInteractiveView";
import { AnnualCalendarHighlights } from "@/components/sections/events/AnnualCalendarHighlights";
import { SportsAndCultural } from "@/components/sections/events/SportsAndCultural";
import { CompetitionsBand } from "@/components/sections/events/CompetitionsBand";
import { PastEventsGallery } from "@/components/sections/events/PastEventsGallery";

export const metadata: Metadata = {
  title: "Activities & Events | Raynott International School",
  description:
    "Explore upcoming school events, annual calendar highlights, sports programmes, cultural showcases, Olympiads, and past event galleries at Raynott International School.",
};

export default function EventsPage() {
  return (
    <>
      <EventsInteractiveView />
      <AnnualCalendarHighlights />
      <SportsAndCultural />
      <CompetitionsBand />
      <PastEventsGallery />
    </>
  );
}
