import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/layout/CTABand";
import { AboutNavStrip } from "@/components/sections/about/AboutNavStrip";
import { HistoryTimeline } from "@/components/sections/about/HistoryTimeline";
import { VisionMissionValues } from "@/components/sections/about/VisionMissionValues";
import { LeadershipMessagesSection } from "@/components/sections/about/LeadershipMessagesSection";
import { ManagementLeadership } from "@/components/sections/about/ManagementLeadership";
import { AboutAchievements } from "@/components/sections/about/AboutAchievements";
import { AboutWhyChooseUs } from "@/components/sections/about/AboutWhyChooseUs";

export const metadata: Metadata = {
  title: "About Us | Raynott International School",
  description:
    "Discover Raynott International School — our history, vision, mission, core values, leadership messages, achievements, and why families choose us.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Discover Raynott International School"
        description="Raynott International School is committed to providing quality education through innovative teaching methodologies, modern infrastructure and holistic development programmes. We focus on nurturing confident, responsible, creative and independent learners who are prepared to meet the challenges of tomorrow."
        breadcrumbs={[{ label: "About Us" }]}
      />
      <AboutNavStrip />
      <HistoryTimeline />
      <VisionMissionValues />
      <LeadershipMessagesSection />
      <ManagementLeadership />
      <AboutAchievements />
      <AboutWhyChooseUs />
      <CTABand />
    </>
  );
}
