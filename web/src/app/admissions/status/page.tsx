import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { AdmissionsNavStrip } from "@/components/sections/admissions/AdmissionsNavStrip";
import { StatusTracker } from "@/components/sections/admissions/StatusTracker";
import { AdmissionHelpdesk } from "@/components/sections/admissions/AdmissionHelpdesk";

export const metadata: Metadata = {
  title: "Track Admission Status | Raynott International School",
  description:
    "Check the latest status of your admission application using your reference number and registered contact details.",
};

export default function AdmissionStatusPage() {
  return (
    <>
      <PageHero
        title="Track Your Admission Application"
        description="Stay informed about your child's admission application. Enter your application reference number and registered contact information to check the latest status."
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Track Status" },
        ]}
      />
      <AdmissionsNavStrip />
      <section className="py-9 lg:py-12 bg-mist min-h-[55vh]">
        <Container>
          <StatusTracker />
        </Container>
      </section>
      <AdmissionHelpdesk />
    </>
  );
}
