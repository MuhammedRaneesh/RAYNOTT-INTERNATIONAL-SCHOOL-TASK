import type { Metadata } from "next";
import { StudentLifeHero } from "@/components/sections/student-life/StudentLifeHero";
import { StudentDayTimeline } from "@/components/sections/student-life/StudentDayTimeline";
import { ClubsAndSocieties } from "@/components/sections/student-life/ClubsAndSocieties";
import { StudentLeadership } from "@/components/sections/student-life/StudentLeadership";
import { HouseSystem } from "@/components/sections/student-life/HouseSystem";
import { StudentWellbeing } from "@/components/sections/student-life/StudentWellbeing";
import { CommunityService } from "@/components/sections/student-life/CommunityService";
import { StudentVoices } from "@/components/sections/student-life/StudentVoices";
import { StudentLifeCTA } from "@/components/sections/student-life/StudentLifeCTA";

export const metadata: Metadata = {
  title: "Student Life | Raynott International School",
  description:
    "Discover student life at Raynott International School, from clubs and sports to leadership, wellbeing, community activities, and everyday school experiences.",
};

export default function StudentLifePage() {
  return (
    <>
      <StudentLifeHero />
      <StudentDayTimeline />
      <ClubsAndSocieties />
      <StudentLeadership />
      <HouseSystem />
      <StudentWellbeing />
      <CommunityService />
      <StudentVoices />
      <StudentLifeCTA />
    </>
  );
}
