import Link from "next/link";
import React from "react";
import { BookOpenIcon, DownloadIcon } from "lucide-react";
import { ADMISSIONS_CONFIG } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function SchoolProspectus() {
  return (
    <section
      id="prospectus"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-36"
    >
      <Container>
        <div className="rounded-[20px] border border-line bg-mist p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Book-style visual preview */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-r-[14px] rounded-l-[4px] bg-dark text-white p-7 flex flex-col justify-between shadow-[14px_14px_0_rgba(58,46,156,0.16)] border-l-8 border-accent">
              <div className="flex flex-col gap-2">
                <div className="flex h-10 w-9 items-center justify-center rounded-t-full rounded-b-[4px] bg-white text-primary font-display font-bold text-[19px]">
                  R
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent mt-2">
                  Official Prospectus
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="font-display text-[22px] font-bold leading-tight">
                  Raynott International School
                </p>
                <p className="text-[12.5px] text-line/85">
                  Academic Year {ADMISSIONS_CONFIG.academicYear}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Discover Raynott International School
            </h2>
            <p className="text-[16px] leading-[1.68] text-muted-foreground max-w-[56ch]">
              Explore our school, educational philosophy, academic programmes, facilities, and student experiences through our official prospectus.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={!ADMISSIONS_CONFIG.prospectusAvailable}
                title="Prospectus PDF is not uploaded yet"
                className="h-11 px-5"
              >
                <DownloadIcon className="size-4" />
                <span>
                  {ADMISSIONS_CONFIG.prospectusAvailable
                    ? "Download Prospectus"
                    : "Download Prospectus (Coming Soon)"}
                </span>
              </Button>
              <Button asChild variant="accent" size="lg" className="h-11 px-5">
                <Link href="/admissions/helpdesk">
                  <BookOpenIcon className="size-4" />
                  <span>Request a Physical Copy</span>
                </Link>
              </Button>
            </div>

            {!ADMISSIONS_CONFIG.prospectusAvailable && (
              <p className="text-[13px] text-muted-foreground">
                The digital prospectus file will be enabled once uploaded by the school. Contact the Admissions Helpdesk for a printed copy.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
