"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  BusIcon,
  CheckCircle2Icon,
  LocateFixedIcon,
} from "lucide-react";
import {
  PTM_DATES,
  PTM_TIME_SLOTS,
  TRANSPORT_HIGHLIGHTS,
} from "@/lib/parent-corner-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ptmBookingSchema,
  type PtmBookingFormValues,
} from "./validation/parent-corner.validation";

export function PtmAndTransport() {
  const [bookedValues, setBookedValues] =
    useState<PtmBookingFormValues | null>(null);
  const [busOpen, setBusOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PtmBookingFormValues>({
    resolver: zodResolver(ptmBookingSchema),
    defaultValues: {
      parentName: "",
      studentInfo: "",
      slot: PTM_TIME_SLOTS[0],
      teacher: "",
    },
  });

  const onSubmit = (values: PtmBookingFormValues) => {
    setBookedValues(values);
  };

  return (
    <section
      id="ptm-booking"
      className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          <div className="lg:col-span-7 rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Parent-teacher meetings
              </h2>
              <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                Reserve a preferred time slot to speak with your child&apos;s class or subject teacher.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PTM_DATES.map((ptm) => (
                <div
                  key={ptm.id}
                  className="rounded-card bg-mist border border-line p-4"
                >
                  <p className="text-[11.5px] font-bold text-primary mb-1">
                    Upcoming PTM
                  </p>
                  <p className="font-display text-[17px] font-bold text-dark">
                    {ptm.date}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {ptm.time} &bull; {ptm.stages}
                  </p>
                </div>
              ))}
            </div>

            {bookedValues ? (
              <div className="rounded-card border border-[#C6F0D6] bg-[#ECFDF3] p-5 flex items-start gap-3">
                <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[17px] font-bold text-dark">
                    Meeting slot preview captured
                  </p>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    Requested <strong className="text-dark">{bookedValues.slot}</strong> for{" "}
                    <strong className="text-dark">{bookedValues.studentInfo}</strong>{" "}
                    with <strong className="text-dark">{bookedValues.teacher}</strong>. Connect a booking API to send live SMS/email confirmations.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => setBookedValues(null)}
                  >
                    Request another slot
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                noValidate
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="ptm-parent">Parent name</Label>
                  <Input
                    id="ptm-parent"
                    placeholder="Full name"
                    {...register("parentName")}
                  />
                  {errors.parentName && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.parentName.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ptm-student">Student name &amp; class</Label>
                  <Input
                    id="ptm-student"
                    placeholder="e.g. Grade 5B"
                    {...register("studentInfo")}
                  />
                  {errors.studentInfo && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.studentInfo.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ptm-slot">Preferred time slot</Label>
                  <select
                    id="ptm-slot"
                    className="flex h-10 w-full rounded-[10px] border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("slot")}
                  >
                    {PTM_TIME_SLOTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ptm-teacher">Teacher / Subject</Label>
                  <Input
                    id="ptm-teacher"
                    placeholder="Class teacher or subject"
                    {...register("teacher")}
                  />
                  {errors.teacher && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.teacher.message}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2 pt-1">
                  <Button type="submit" variant="default" size="lg" className="h-11 px-6">
                    Book meeting slot
                  </Button>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#FFF3E6] text-[#9A4700]">
                <BusIcon className="size-6" />
              </span>
              <div>
                <h2 className="font-display text-[24px] sm:text-[26px] font-bold leading-tight text-dark">
                  Transport &amp; bus tracking
                </h2>
                <p className="mt-1 text-[13.5px] text-muted-foreground">
                  GPS-enabled buses with trained attendants
                </p>
              </div>
            </div>

            <ul className="space-y-3 border-t border-b border-line py-5">
              {TRANSPORT_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-ink"
                >
                  <span
                    className="size-2 rounded-full bg-accent shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full h-11"
              onClick={() => setBusOpen(true)}
            >
              <LocateFixedIcon className="size-4" />
              <span>Open live bus tracking</span>
            </Button>

            <p className="text-[12px] text-muted-foreground">
              Transport figures and hotline shown as editable placeholder details.
            </p>
          </div>
        </div>
      </Container>

      <Dialog open={busOpen} onOpenChange={setBusOpen}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle className="font-display text-[20px] text-dark">
              Live bus tracking
            </DialogTitle>
            <DialogDescription>
              GPS fleet feed preview
            </DialogDescription>
          </DialogHeader>
          <p className="text-[14px] leading-[1.62] text-muted-foreground">
            Connect the school&apos;s GPS transport provider API or deep-link to the parent mobile app to display real-time bus locations and boarding alerts.
          </p>
          <div className="flex justify-end">
            <Button type="button" variant="outline" onClick={() => setBusOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
