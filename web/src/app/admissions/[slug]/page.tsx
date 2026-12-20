import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ADMISSIONS_SLUGS, type AdmissionsSlug } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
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
import { CTABand } from "@/components/layout/CTABand";

const META: Record<AdmissionsSlug, { title: string; description: string }> = {
  procedure: {
    title: "Admission Procedure",
    description:
      "A clear step-by-step overview of our proposed admission workflow from enquiry to confirmation.",
  },
  eligibility: {
    title: "Eligibility Criteria",
    description:
      "General admission eligibility information for families applying to Raynott International School.",
  },
  "age-criteria": {
    title: "Age Criteria",
    description:
      "Age eligibility guidelines for admission. Contact our helpdesk for confirmed age requirements.",
  },
  classes: {
    title: "Class-wise Admissions",
    description:
      "Explore Pre-Primary, Primary, Middle, Secondary, and Senior Secondary learning stages.",
  },
  documents: {
    title: "Required Documents",
    description:
      "Checklist of commonly requested documents to keep ready for your admission application.",
  },
  fees: {
    title: "Fee Structure",
    description:
      "Overview of applicable school fee categories. Contact the admissions office for confirmed details.",
  },
  prospectus: {
    title: "School Prospectus",
    description:
      "Learn about Raynott International School, programmes, facilities, and student life.",
  },
  enquiry: {
    title: "Admission Enquiry",
    description:
      "Submit your questions and our admissions team will guide you through the next steps.",
  },
  faqs: {
    title: "Admission FAQs",
    description:
      "Answers to common parent questions about applying, documents, assessments, and visiting.",
  },
  visit: {
    title: "Book a Campus Visit",
    description:
      "Experience our classrooms, facilities, and learning environment in person.",
  },
  appointment: {
    title: "Schedule an Appointment",
    description:
      "Arrange a conversation with our admissions team to discuss programmes and eligibility.",
  },
  helpdesk: {
    title: "Admission Helpdesk",
    description:
      "Phone, email, WhatsApp, office hours, and campus address for all admissions queries.",
  },
};

export function generateStaticParams() {
  return ADMISSIONS_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = META[slug as AdmissionsSlug];
  if (!info) return { title: "Admissions | Raynott International School" };
  return {
    title: `${info.title} | Raynott International School`,
    description: info.description,
  };
}

async function resolveSlug(params: Promise<{ slug: string }>): Promise<AdmissionsSlug> {
  const { slug } = await params;
  if (!ADMISSIONS_SLUGS.includes(slug as AdmissionsSlug)) {
    notFound();
  }
  return slug as AdmissionsSlug;
}

function AdmissionsHeroSkeleton() {
  return (
    <section className="relative bg-mist border-b border-line overflow-hidden" aria-hidden="true">
      <Container className="relative pt-5 pb-9 lg:pt-6 lg:pb-11 flex flex-col gap-3.5">
        <div className="h-5 w-48 rounded bg-line/70 animate-pulse" />
        <div className="max-w-3xl flex flex-col gap-3.5">
          <div className="h-12 w-3/4 max-w-md rounded bg-line/70 animate-pulse" />
          <div className="h-6 w-full max-w-xl rounded bg-line/60 animate-pulse" />
        </div>
      </Container>
    </section>
  );
}

function AdmissionsContentSkeleton() {
  return (
    <div className="min-h-[55vh] py-11 lg:py-14 bg-white" aria-hidden="true">
      <Container className="flex flex-col gap-5">
        <div className="h-9 w-72 rounded bg-mist animate-pulse" />
        <div className="h-5 w-full max-w-2xl rounded bg-mist animate-pulse" />
        <div className="h-56 w-full rounded-[18px] bg-mist border border-line animate-pulse" />
      </Container>
    </div>
  );
}

async function AdmissionsSubPageHero({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const typedSlug = await resolveSlug(params);
  const meta = META[typedSlug];

  return (
    <PageHero
      title={meta.title}
      description={meta.description}
      breadcrumbs={[
        { label: "Admissions", href: "/admissions" },
        { label: meta.title },
      ]}
    />
  );
}

async function AdmissionsSubPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const typedSlug = await resolveSlug(params);

  return (
    <>
      <div className="min-h-[55vh]">
        {typedSlug === "procedure" && <AdmissionProcedure />}
        {typedSlug === "eligibility" && <EligibilityCriteria />}
        {typedSlug === "age-criteria" && <AgeCriteria />}
        {typedSlug === "classes" && <ClassWiseAdmissions />}
        {typedSlug === "documents" && <RequiredDocuments />}
        {typedSlug === "fees" && <FeeStructure />}
        {typedSlug === "prospectus" && <SchoolProspectus />}
        {typedSlug === "enquiry" && <AdmissionEnquiry />}
        {typedSlug === "faqs" && <AdmissionFAQs />}
        {typedSlug === "visit" && <CampusVisit />}
        {typedSlug === "appointment" && <AppointmentSection />}
        {typedSlug === "helpdesk" && <AdmissionHelpdesk />}
      </div>
      {typedSlug !== "helpdesk" && <CTABand />}
    </>
  );
}

export default function AdmissionsSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<AdmissionsHeroSkeleton />}>
        <AdmissionsSubPageHero params={params} />
      </Suspense>
      <AdmissionsNavStrip />
      <Suspense fallback={<AdmissionsContentSkeleton />}>
        <AdmissionsSubPageContent params={params} />
      </Suspense>
    </>
  );
}
