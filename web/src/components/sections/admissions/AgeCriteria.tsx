import React from "react";
import { InfoIcon } from "lucide-react";
import { AGE_CRITERIA_ROWS } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";

export function AgeCriteria() {
  return (
    <section
      id="age-criteria"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-36"
    >
      <Container className="flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Age Requirements for Admission
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            Age eligibility is determined according to the student&apos;s age and the applicable admission guidelines for each class.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[14px] border border-line">
          <table className="w-full min-w-[480px] text-left border-collapse">
            <thead className="bg-dark text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Class
                </th>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Minimum Age
                </th>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Maximum Age
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {AGE_CRITERIA_ROWS.map((row) => (
                <tr key={row.className} className="hover:bg-mist/60 transition-colors">
                  <td className="px-6 py-4 font-semibold text-dark text-[15px]">
                    {row.className}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-[14.5px]">
                    {row.minAge}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-[14.5px]">
                    {row.maxAge}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-btn bg-sky/45 border border-line px-4 py-3.5 flex items-start gap-3 max-w-2xl text-[14px] text-dark">
          <InfoIcon className="size-4.5 text-primary shrink-0 mt-0.5" />
          <p>
            For accurate age eligibility information, please contact our admissions helpdesk.
          </p>
        </div>
      </Container>
    </section>
  );
}
