import React from "react";
import { MANAGEMENT_TEAM, SCHOOL_LEADERSHIP_ROLES } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function ManagementLeadership() {
  return (
    <section id="leadership" className="py-11 lg:py-14 bg-white scroll-mt-36">
      <Container className="flex flex-col gap-16">
        {/* Management Team */}
        <div id="management" className="scroll-mt-36">
          <div className="max-w-2xl mb-9 flex flex-col gap-2">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Management Team
            </h2>
            <p className="text-[15.5px] text-muted-foreground">
              Academic deans and wing directors overseeing curriculum, wellbeing, and athletics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line">
            {MANAGEMENT_TEAM.map((member) => (
              <article
                key={member.name}
                className="py-7 sm:px-5 lg:[&:first-child]:pl-0 lg:[&:last-child]:pr-0 border-b border-line lg:border-b-0 lg:[&:not(:first-child)]:border-l flex flex-col gap-4"
              >
                <span
                  className="flex size-14 items-center justify-center rounded-t-full rounded-b-[6px] bg-primary text-white font-display text-[17px] font-bold"
                  aria-hidden="true"
                >
                  {member.initials}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[18.5px] font-bold text-dark">
                    {member.name}
                  </h3>
                  <p className="text-[13.5px] font-semibold text-primary">
                    {member.role}
                  </p>
                  <p className="text-[13.5px] text-muted-foreground">
                    {member.department}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* School Leadership */}
        <div className="border-t border-line pt-14">
          <div className="max-w-2xl mb-8 flex flex-col gap-2">
            <h2 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-dark">
              School Leadership
            </h2>
            <p className="text-[15px] text-muted-foreground">
              Dedicated coordinators guiding each stage of student learning and parent partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
            {SCHOOL_LEADERSHIP_ROLES.map((role) => (
              <div
                key={role.title}
                className="border-b border-line py-5 pr-5 lg:px-6 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l flex flex-col gap-1"
              >
                <p className="text-[13px] font-semibold text-primary">
                  {role.title}
                </p>
                <p className="font-display text-[18px] font-bold text-dark">
                  {role.name}
                </p>
                <p className="text-[13.5px] text-muted-foreground">
                  {role.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
