import type { Metadata } from "next";
import { ADMISSIONS_CONFIG } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { AdmissionsNavStrip } from "@/components/sections/admissions/AdmissionsNavStrip";
import { AdmissionApplicationForm } from "@/components/forms/AdmissionApplicationForm";
import { AdmissionHelpdesk } from "@/components/sections/admissions/AdmissionHelpdesk";

export const metadata: Metadata = {
  title: `Online Admission Application ${ADMISSIONS_CONFIG.academicYear} | Raynott International School`,
  description:
    "Start your child's online admission application for Raynott International School.",
};

export default function AdmissionApplyPage() {
  return (
    <>
      <PageHero
        title="Online Admission Application"
        description="Start your child's admission application by providing the required information. Please ensure all details are accurate before submitting."
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Online Application" },
        ]}
      />
      <AdmissionsNavStrip />
      <section className="py-9 lg:py-12 bg-mist min-h-[60vh]">
        <Container className="max-w-5xl">
          <AdmissionApplicationForm />
        </Container>
      </section>
      <AdmissionHelpdesk />
    </>
  );
}
