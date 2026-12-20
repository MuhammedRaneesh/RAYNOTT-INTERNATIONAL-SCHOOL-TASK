import type { Metadata } from "next";
import { CTABand } from "@/components/layout/CTABand";
import { AcademicsHero } from "@/components/sections/academics/AcademicsHero";
import { AcademicsNavStrip } from "@/components/sections/academics/AcademicsNavStrip";
import { ProgrammeTabs } from "@/components/sections/academics/ProgrammeTabs";
import { FeatureGrid } from "@/components/sections/academics/FeatureGrid";
import { AcademicCalendarSection } from "@/components/sections/academics/AcademicCalendarSection";

export const metadata: Metadata = {
  title: "Academics | Raynott International School",
  description:
    "Explore our five academic programmes from Pre-Primary to Senior Secondary, twenty core academic features, and the 2026–27 academic calendar.",
};

export default function AcademicsPage() {
  return (
    <>
      <AcademicsHero />
      <AcademicsNavStrip />
      <ProgrammeTabs />
      <FeatureGrid />
      <AcademicCalendarSection />
      <CTABand
        title="Begin Your Child's Journey with Us"
        description="Connect with our admissions team to explore grade placement, curriculum pathways, and campus visits."
        primaryLabel="Apply for Admission"
        primaryHref="/admissions/apply"
        secondaryLabel="Enquire Now"
        secondaryHref="/#enquiry"
      />
    </>
  );
}
