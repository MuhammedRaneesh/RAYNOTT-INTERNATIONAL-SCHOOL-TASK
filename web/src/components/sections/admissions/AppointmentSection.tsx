"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircleIcon, CheckCircle2Icon, ClockIcon, Loader2Icon } from "lucide-react";
import { APPOINTMENT_PURPOSES } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  extractAdmissionApiError,
  useSubmitAppointmentMutation,
} from "./hooks/useAdmissions";
import {
  appointmentSchema,
  type AppointmentFormValues,
} from "./validation/admissions.validation";

export function AppointmentSection() {
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const appointmentMutation = useSubmitAppointmentMutation();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      parentName: "",
      contactNumber: "",
      email: "",
      purpose: APPOINTMENT_PURPOSES[0],
      preferredDate: "",
      preferredTime: "",
      message: "",
    },
  });

  const onSubmit = async (values: AppointmentFormValues) => {
    setResult(null);
    try {
      const res = await appointmentMutation.mutateAsync(values);
      setResult({ ok: true, message: res.message });
      reset();
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      if (parsed.fieldErrors) {
        for (const [key, msg] of Object.entries(parsed.fieldErrors)) {
          setError(key as keyof AppointmentFormValues, { message: msg });
        }
      }
      setResult({ ok: false, message: parsed.message });
    }
  };

  return (
    <section
      id="appointment"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="flex size-11 items-center justify-center rounded-btn bg-mist text-primary">
            <ClockIcon className="size-5" />
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Connect With Our Admissions Team
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-[44ch]">
            Schedule a conversation with our admissions team to discuss academic programmes, eligibility, and the admission process.
          </p>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(onSubmit)(e)}
          noValidate
          className="lg:col-span-7 rounded-[18px] border border-line bg-mist/60 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {result && (
            <div
              role="status"
              className={
                result.ok
                  ? "sm:col-span-2 rounded-btn border border-[#C6F0D6] bg-[#ECFDF3] px-4 py-3 text-[13.5px] text-dark flex items-start gap-2.5"
                  : "sm:col-span-2 rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] text-destructive flex items-start gap-2.5"
              }
            >
              {result.ok ? (
                <CheckCircle2Icon className="size-4.5 shrink-0 mt-0.5 text-[#15803D]" />
              ) : (
                <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-destructive" />
              )}
              <span>{result.message}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-name">Parent Name *</Label>
            <Input
              id="appt-name"
              placeholder="Enter parent name"
              className="bg-white"
              {...register("parentName", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.parentName && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.parentName.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-phone">Contact Number *</Label>
            <Input
              id="appt-phone"
              type="tel"
              placeholder="+91 98000 00000"
              className="bg-white"
              {...register("contactNumber", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.contactNumber && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.contactNumber.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-email">Email</Label>
            <Input
              id="appt-email"
              type="email"
              placeholder="parent@email.com"
              className="bg-white"
              {...register("email", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.email && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-purpose">Appointment Purpose</Label>
            <select
              id="appt-purpose"
              className="flex h-10 w-full rounded-btn border border-input bg-white px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
              {...register("purpose")}
            >
              {APPOINTMENT_PURPOSES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-date">Preferred Date *</Label>
            <Input
              id="appt-date"
              type="date"
              className="bg-white"
              {...register("preferredDate", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.preferredDate && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.preferredDate.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-time">Preferred Time</Label>
            <Input id="appt-time" type="time" className="bg-white" {...register("preferredTime")} />
            {errors.preferredTime && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.preferredTime.message}
              </p>
            )}
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="appt-msg">Message</Label>
            <Textarea
              id="appt-msg"
              placeholder="Any topics you would like us to prepare for..."
              className="bg-white"
              {...register("message")}
            />
          </div>
          <div className="sm:col-span-2 pt-1">
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={appointmentMutation.isPending}
              className="h-11 px-6"
            >
              {appointmentMutation.isPending && (
                <Loader2Icon className="size-4 animate-spin" />
              )}
              <span>Request Appointment</span>
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
