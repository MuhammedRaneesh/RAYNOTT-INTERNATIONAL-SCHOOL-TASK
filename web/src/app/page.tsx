import { Hero } from "@/components/sections/home/Hero";
import { Welcome } from "@/components/sections/home/Welcome";
import { AboutVisionMission } from "@/components/sections/home/AboutVisionMission";
import { LeadershipMessages } from "@/components/sections/home/LeadershipMessages";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { AcademicProgrammes } from "@/components/sections/home/AcademicProgrammes";
import { SpecialFeatures } from "@/components/sections/home/SpecialFeatures";
import { InfrastructureMosaic } from "@/components/sections/home/InfrastructureMosaic";
import { BeyondClassroom } from "@/components/sections/home/BeyondClassroom";
import { SportsActivities } from "@/components/sections/home/SportsActivities";
import { LatestNews } from "@/components/sections/home/LatestNews";
import { StudentAchievements } from "@/components/sections/home/StudentAchievements";
import { ParentTestimonials } from "@/components/sections/home/ParentTestimonials";
import { EnquirySection } from "@/components/sections/home/EnquirySection";
import { SchoolGallery } from "@/components/sections/home/SchoolGallery";
import { ContactSection } from "@/components/sections/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <AboutVisionMission />
      <LeadershipMessages />
      <WhyChooseUs />
      <AcademicProgrammes />
      <SpecialFeatures />
      <InfrastructureMosaic />
      <BeyondClassroom />
      <SportsActivities />
      <LatestNews />
      <StudentAchievements />
      <ParentTestimonials />
      <EnquirySection />
      <SchoolGallery />
      <ContactSection />
    </>
  );
}
