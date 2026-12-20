import type { Metadata } from "next";
import { INFRASTRUCTURE_SPACES } from "@/lib/infrastructure-data";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/layout/CTABand";
import { InfrastructureSpaces } from "@/components/sections/infrastructure/InfrastructureSpaces";
import { VirtualTourSection } from "@/components/sections/infrastructure/VirtualTourSection";

export const metadata: Metadata = {
  title: "Infrastructure | Raynott International School",
  description:
    "Explore our campus architecture, smart classrooms, science and robotics labs, library, sports grounds, auditorium, creative studios, and safety systems.",
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        title="A campus built for learning"
        description="Every space at Raynott is designed to help children learn better, stay safe and enjoy school."
        breadcrumbs={[{ label: "Infrastructure" }]}
      />

      {/* Compact section jump bar */}
      <div className="bg-white border-b border-line">
        <Container className="py-2.5">
          <nav
            aria-label="Infrastructure spaces"
            className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex flex-nowrap items-center gap-x-1.5 min-w-max">
              {INFRASTRUCTURE_SPACES.map((space) => (
                <li key={space.id}>
                  <a
                    href={`#${space.id}`}
                    className="inline-flex rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-muted-foreground hover:bg-mist hover:text-primary transition-colors whitespace-nowrap"
                  >
                    {space.shortLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#virtual-tour"
                  className="inline-flex rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-primary hover:bg-mist transition-colors whitespace-nowrap"
                >
                  Virtual tour
                </a>
              </li>
            </ul>
          </nav>
        </Container>
      </div>

      <InfrastructureSpaces />
      <VirtualTourSection />
      <CTABand
        title="Explore learning resources & student facilities"
        description="Discover how our library services, laboratories, arts studios, dining, wellbeing, and transportation support daily school life."
        primaryLabel="View Facilities"
        primaryHref="/facilities"
        secondaryLabel="Apply for Admission"
        secondaryHref="/admissions/apply"
      />
    </>
  );
}
