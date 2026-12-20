import type { Metadata } from "next";
import { ParentCornerGate } from "@/components/auth/ParentCornerGate";
import { ParentCornerHub } from "@/components/sections/parent-corner/ParentCornerHub";
import { PtmAndTransport } from "@/components/sections/parent-corner/PtmAndTransport";
import { ParentGuidelines } from "@/components/sections/parent-corner/ParentGuidelines";
import { FeedbackAndFaqs } from "@/components/sections/parent-corner/FeedbackAndFaqs";

export const metadata: Metadata = {
  title: "Parent Corner | Raynott International School",
  description:
    "Access fee payment details, circulars, academic calendar, PTM slot booking, transport tracking, parent guidelines, feedback, and FAQs at Raynott International School.",
};

export default function ParentCornerPage() {
  return (
    <ParentCornerGate>
      <ParentCornerHub />
      <PtmAndTransport />
      <ParentGuidelines />
      <FeedbackAndFaqs />
    </ParentCornerGate>
  );
}
