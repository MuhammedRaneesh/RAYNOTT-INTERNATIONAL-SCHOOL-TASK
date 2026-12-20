import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, FilePenLineIcon, SearchIcon } from "lucide-react";
import { ADMISSIONS_CONFIG } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { AdmissionsHero } from "@/components/sections/admissions/AdmissionsHero";
import { AdmissionsNavStrip } from "@/components/sections/admissions/AdmissionsNavStrip";
import { AdmissionProcedure } from "@/components/sections/admissions/AdmissionProcedure";
import { EligibilityCriteria } from "@/components/sections/admissions/EligibilityCriteria";
import { AgeCriteria } from "@/components/sections/admissions/AgeCriteria";
import { ClassWiseAdmissions } from "@/components/sections/admissions/ClassWiseAdmissions";
import { RequiredDocuments } from "@/components/sections/admissions/RequiredDocuments";
import { FeeStructure } from "@/components/sections/admissions/FeeStructure";
import { SchoolProspectus } from "@/components/sections/admissions/SchoolProspectus";
import { AdmissionEnquiry } from "@/components/sections/admissions/AdmissionEnquiry";
import { AdmissionFAQs } from "@/components/sections/admissions/AdmissionFAQs";
import { CampusVisit } from "@/components/sections/admissions/CampusVisit";
import { AppointmentSection } from "@/components/sections/admissions/AppointmentSection";
import { AdmissionHelpdesk } from "@/components/sections/admissions/AdmissionHelpdesk";

export const metadata: Metadata = {
  title: `Admissions ${ADMISSIONS_CONFIG.academicYear} | Raynott International School`,
  description:
    "Explore the admission procedure, eligibility, age criteria, class-wise stages, required documents, fee structure, online application, and campus visits.",
};

export default function AdmissionsPage() {
  return (
    <>
      <AdmissionsHero />
      <AdmissionsNavStrip />
      <AdmissionProcedure />
      <EligibilityCriteria />
      <AgeCriteria />
      <ClassWiseAdmissions />
      <RequiredDocuments />
      <FeeStructure />
      <SchoolProspectus />

      {/* Dedicated Online Application & Status Tracking Gateway Band */}
      <section className="py-14 lg:py-16 bg-primary text-white border-t border-line/20">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[16px] border border-white/15 bg-white/[0.06] p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <FilePenLineIcon className="size-7 text-accent" />
              <h2 className="font-display text-[24px] font-bold text-white">
                Online Admission Application
              </h2>
              <p className="text-[15px] leading-[1.6] text-line/90">
                Complete our guided 6-step application covering student details, parent information, previous academics, and documents.
              </p>
            </div>
            <div>
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <Link href="/admissions/apply">
                  <span>Start Application</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-[16px] border border-white/15 bg-white/[0.06] p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <SearchIcon className="size-7 text-accent" />
              <h2 className="font-display text-[24px] font-bold text-white">
                Track Your Application Status
              </h2>
              <p className="text-[15px] leading-[1.6] text-line/90">
                Already applied? Check updates using your application reference number and registered phone number or email.
              </p>
            </div>
            <div>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 px-6 border-white/35 bg-white/5 text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/admissions/status">
                  <span>Track Status</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <AdmissionEnquiry />
      <AdmissionFAQs />
      <CampusVisit />
      <AppointmentSection />
      <AdmissionHelpdesk />
    </>
  );
}
