import type { Metadata } from "next";
import { CareersHero } from "@/components/sections/careers/CareersHero";
import { WhyWorkWithUs } from "@/components/sections/careers/WhyWorkWithUs";
import { CareersInteractiveFlow } from "@/components/sections/careers/CareersInteractiveFlow";

export const metadata: Metadata = {
  title: "Careers | Raynott International School",
  description:
    "Explore open teaching and administrative positions, hiring steps, staff benefits, and online job applications at Raynott International School.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <WhyWorkWithUs />
      <CareersInteractiveFlow />
    </>
  );
}
