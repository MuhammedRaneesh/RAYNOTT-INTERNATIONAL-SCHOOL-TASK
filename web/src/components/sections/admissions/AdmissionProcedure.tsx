import React from "react";
import {
  CheckCircle2Icon,
  ClipboardCheckIcon,
  CompassIcon,
  FilePenLineIcon,
  MessageSquareIcon,
  UploadIcon,
  UsersIcon,
} from "lucide-react";
import { ADMISSION_PROCEDURE_STEPS } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";

const STEP_ICON_MAP = {
  "message-square": MessageSquareIcon,
  compass: CompassIcon,
  "file-pen": FilePenLineIcon,
  upload: UploadIcon,
  users: UsersIcon,
  "clipboard-check": ClipboardCheckIcon,
  "check-circle": CheckCircle2Icon,
};

export function AdmissionProcedure() {
  return (
    <section
      id="procedure"
      className="py-11 lg:py-14 bg-white scroll-mt-36"
    >
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2.5">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Your Admission Journey, Made Simple
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            Our admission process is designed to be transparent, convenient, and straightforward for parents and students.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-line">
          {ADMISSION_PROCEDURE_STEPS.map((item) => {
            const IconComp = STEP_ICON_MAP[item.icon];
            return (
              <li
                key={item.step}
                className="border-b border-line py-7 pr-6 lg:px-6 lg:[&:nth-child(4n+1)]:pl-0 lg:[&:nth-child(4n)]:pr-0 lg:[&:not(:nth-child(4n+1))]:border-l flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[13px] font-bold text-primary tabular-nums">
                    Step {item.step}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-btn bg-mist text-primary">
                    <IconComp className="size-4.5" />
                  </span>
                </div>
                <h3 className="font-display text-[18.5px] font-bold text-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                  {item.description}
                </p>
              </li>
            );
          })}
          <li className="border-b border-line py-7 lg:px-6 lg:border-l flex flex-col justify-between gap-3 bg-mist/60 px-5">
            <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
              Note: These steps represent the proposed admission workflow and remain editable to match confirmed school policies.
            </p>
          </li>
        </ol>
      </Container>
    </section>
  );
}
