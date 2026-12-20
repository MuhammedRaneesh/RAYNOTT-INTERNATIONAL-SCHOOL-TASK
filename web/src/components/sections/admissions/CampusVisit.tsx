"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertCircleIcon,
  CalendarIcon,
  CheckCircle2Icon,
  Loader2Icon,
} from "lucide-react";
import { VISIT_TIME_SLOTS } from "@/lib/admissions-data";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  extractAdmissionApiError,
  useSubmitCampusVisitMutation,
} from "./hooks/useAdmissions";
import {
  campusVisitSchema,
  type CampusVisitFormValues,
} from "./validation/admissions.validation";

const INITIAL_VALUES: CampusVisitFormValues = {
  parentName: "",
  email: "",
  mobile: "",
  visitDate: "",
  timeSlot: VISIT_TIME_SLOTS[0],
  visitors: "2",
  message: "",
};

export function CampusVisit() {
  const [submittedValues, setSubmittedValues] =
    useState<CampusVisitFormValues | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const visitMutation = useSubmitCampusVisitMutation();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CampusVisitFormValues>({
    resolver: zodResolver(campusVisitSchema),
    defaultValues: INITIAL_VALUES,
  });

  const onSubmit = async (values: CampusVisitFormValues) => {
    setServerError(null);
    try {
      await visitMutation.mutateAsync(values);
      setSubmittedValues(values);
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      if (parsed.fieldErrors) {
        for (const [key, msg] of Object.entries(parsed.fieldErrors)) {
          setError(key as keyof CampusVisitFormValues, { message: msg });
        }
      }
      setServerError(parsed.message);
    }
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setServerError(null);
    reset(INITIAL_VALUES);
  };

  return (
    <section
      id="campus-visit"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="flex size-11 items-center justify-center rounded-btn bg-sky text-dark">
            <CalendarIcon className="size-5" />
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Experience Our Campus
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-[44ch]">
            Visit Raynott International School and explore the learning spaces, facilities, and environment where students learn and grow.
          </p>
          <p className="text-[13px] text-muted-foreground pt-1">
            Office hours: <span className="font-semibold text-dark">{SCHOOL_INFO.officeHours}</span>
          </p>
        </div>

        <div className="lg:col-span-7 rounded-[18px] border border-line bg-white p-6 sm:p-8">
          {submittedValues ? (
            <div className="flex flex-col gap-4" role="status">
              <div className="flex items-start gap-3">
                <CheckCircle2Icon className="size-6 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-[21px] font-bold text-dark">
                    Campus visit request received
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-muted-foreground">
                    Thank you, <strong className="text-dark">{submittedValues.parentName}</strong>. Our admissions team will confirm your requested tour:
                  </p>
                </div>
              </div>

              <dl className="rounded-[12px] border border-line bg-mist/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
                <div>
                  <dt className="text-muted-foreground font-medium">Preferred Date</dt>
                  <dd className="font-bold text-dark">{submittedValues.visitDate}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground font-medium">Time Slot</dt>
                  <dd className="font-bold text-dark">{submittedValues.timeSlot}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground font-medium">Mobile Number</dt>
                  <dd className="font-bold text-dark">{submittedValues.mobile}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground font-medium">Visitors</dt>
                  <dd className="font-bold text-dark">{submittedValues.visitors}</dd>
                </div>
              </dl>

              <div className="pt-1">
                <Button type="button" variant="outline" onClick={handleReset}>
                  Request another visit
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleSubmit(onSubmit)(e)}
              noValidate
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {serverError && (
                <div
                  role="alert"
                  className="sm:col-span-2 rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] text-destructive flex items-start gap-2.5"
                >
                  <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-parent">Parent / Guardian Name *</Label>
                <Input
                  id="visit-parent"
                  placeholder="Enter parent name"
                  {...register("parentName")}
                />
                {errors.parentName && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.parentName.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-email">Email</Label>
                <Input
                  id="visit-email"
                  type="email"
                  placeholder="parent@email.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-mobile">Mobile Number *</Label>
                <Input
                  id="visit-mobile"
                  type="tel"
                  placeholder="+91 98000 00000"
                  {...register("mobile")}
                />
                {errors.mobile && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.mobile.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-date">Preferred Visit Date *</Label>
                <Input id="visit-date" type="date" {...register("visitDate")} />
                {errors.visitDate && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.visitDate.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-slot">Preferred Time Slot</Label>
                <select
                  id="visit-slot"
                  className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                  {...register("timeSlot")}
                >
                  {VISIT_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="visit-visitors">Number of Visitors</Label>
                <Input
                  id="visit-visitors"
                  type="number"
                  min={1}
                  max={6}
                  {...register("visitors")}
                />
                {errors.visitors && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.visitors.message}
                  </p>
                )}
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="visit-msg">Additional Message</Label>
                <Textarea
                  id="visit-msg"
                  placeholder="Mention any facilities or classes you would like to tour..."
                  {...register("message")}
                />
              </div>
              <div className="sm:col-span-2 pt-1">
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  disabled={visitMutation.isPending}
                  className="h-11 px-6"
                >
                  {visitMutation.isPending && (
                    <Loader2Icon className="size-4 animate-spin" />
                  )}
                  <span>Request Campus Visit</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
