import Link from "next/link";
import React from "react";
import { DownloadIcon } from "lucide-react";
import { ADMISSIONS_CONFIG, FEE_CATEGORIES } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function FeeStructure() {
  return (
    <section
      id="fees"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container className="flex flex-col gap-9">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl flex flex-col gap-2.5">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
              Fee Structure
            </h2>
            <p className="text-[16px] leading-[1.65] text-muted-foreground">
              We aim to provide transparent information about school fees and applicable charges.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button asChild variant="default" size="default">
              <Link href="/admissions/helpdesk">Contact Admissions</Link>
            </Button>
            {ADMISSIONS_CONFIG.feePdfAvailable && (
              <Button variant="outline" size="default">
                <DownloadIcon className="size-4" />
                <span>Download Fee Structure</span>
              </Button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
          <table className="w-full min-w-[560px] text-left border-collapse">
            <thead className="bg-dark text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Fee Category
                </th>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Description
                </th>
                <th scope="col" className="px-6 py-4 font-display text-[14.5px] font-semibold">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {FEE_CATEGORIES.map((row) => (
                <tr key={row.category} className="hover:bg-mist/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-dark text-[15px] whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-[14px]">
                    {row.note}
                  </td>
                  <td className="px-6 py-4 text-[13.5px] font-medium text-primary">
                    Contact the Admissions Office for the latest fee details.
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
