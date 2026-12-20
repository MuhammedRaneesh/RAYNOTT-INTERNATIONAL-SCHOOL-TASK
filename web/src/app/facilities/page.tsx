import type { Metadata } from "next";
import { FacilitiesHero } from "@/components/sections/facilities/FacilitiesHero";
import { AcademicFacilities } from "@/components/sections/facilities/AcademicFacilities";
import { SportsFacilities } from "@/components/sections/facilities/SportsFacilities";
import { CreativeFacilities } from "@/components/sections/facilities/CreativeFacilities";
import { StudentWellbeing } from "@/components/sections/facilities/StudentWellbeing";
import { DiningFacilities } from "@/components/sections/facilities/DiningFacilities";
import { SafetyFacilities } from "@/components/sections/facilities/SafetyFacilities";
import { Transportation } from "@/components/sections/facilities/Transportation";
import { DigitalLearning } from "@/components/sections/facilities/DigitalLearning";
import { FacilitiesGallery } from "@/components/sections/facilities/FacilitiesGallery";
import { CampusVisitCTA } from "@/components/sections/facilities/CampusVisitCTA";

export const metadata: Metadata = {
  title: "School Facilities | Raynott International School",
  description:
    "Explore the academic, sports, creative, and student-support facilities at Raynott International School. Discover the learning environment designed to support student growth.",
};

export default function FacilitiesPage() {
  return (
    <>
      <FacilitiesHero />
      <AcademicFacilities />
      <SportsFacilities />
      <CreativeFacilities />
      <StudentWellbeing />
      <DiningFacilities />
      <SafetyFacilities />
      <Transportation />
      <DigitalLearning />
      <FacilitiesGallery />
      <CampusVisitCTA />
    </>
  );
}
