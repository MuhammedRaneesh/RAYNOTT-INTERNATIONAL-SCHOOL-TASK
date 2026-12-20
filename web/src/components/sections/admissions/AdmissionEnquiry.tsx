"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircleIcon, CheckCircle2Icon, Loader2Icon } from "lucide-react";
import { APPLICATION_CLASS_OPTIONS } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  extractAdmissionApiError,
  useSubmitEnquiryMutation,
} from "./hooks/useAdmissions";
import {
  admissionEnquirySchema,
  type AdmissionEnquiryFormValues,
} from "./validation/admissions.validation";

const CONTACT_METHODS = ["Phone Call", "Email", "WhatsApp"];

export function AdmissionEnquiry() {
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const enquiryMutation = useSubmitEnquiryMutation();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AdmissionEnquiryFormValues>({
    resolver: zodResolver(admissionEnquirySchema),
    defaultValues: {
      parentName: "",
      email: "",
      mobile: "",
      studentName: "",
      interestedClass: APPLICATION_CLASS_OPTIONS[0],
      contactMethod: CONTACT_METHODS[0],
      message: "",
    },
  });

  const onSubmit = async (values: AdmissionEnquiryFormValues) => {
    setResult(null);
    try {
      const res = await enquiryMutation.mutateAsync({
        ...values,
        source: "admissions",
      });
      setResult({ ok: true, message: res.message });
      reset();
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      if (parsed.fieldErrors) {
        for (const [key, msg] of Object.entries(parsed.fieldErrors)) {
          setError(key as keyof AdmissionEnquiryFormValues, { message: msg });
        }
      }
      setResult({ ok: false, message: parsed.message });
    }
  };

  return (
    <section
      id="enquiry"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Have Questions About Admissions?
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-[44ch]">
            Our admissions team is here to guide you through the process and help you find the right learning opportunity for your child.
          </p>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(onSubmit)(e)}
          noValidate
          className="lg:col-span-7 rounded-[18px] border border-line bg-white p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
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
            <Label htmlFor="enq-parentName">Parent / Guardian Name *</Label>
            <Input
              id="enq-parentName"
              placeholder="Enter parent name"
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
            <Label htmlFor="enq-studentName">Student Name *</Label>
            <Input
              id="enq-studentName"
              placeholder="Enter student name"
              {...register("studentName", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.studentName && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.studentName.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-email">Email Address</Label>
            <Input
              id="enq-email"
              type="email"
              placeholder="parent@email.com"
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
            <Label htmlFor="enq-mobile">Mobile Number *</Label>
            <Input
              id="enq-mobile"
              type="tel"
              placeholder="+91 98000 00000"
              {...register("mobile", {
                onChange: () => result && setResult(null),
              })}
            />
            {errors.mobile && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.mobile.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-class">Interested Class</Label>
            <select
              id="enq-class"
              className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
              {...register("interestedClass")}
            >
              {APPLICATION_CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-method">Preferred Contact Method</Label>
            <select
              id="enq-method"
              className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
              {...register("contactMethod")}
            >
              {CONTACT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="enq-message">Message</Label>
            <Textarea
              id="enq-message"
              placeholder="Write your question about admissions..."
              {...register("message")}
            />
          </div>
          <div className="sm:col-span-2 pt-1">
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={enquiryMutation.isPending}
              className="h-11 px-6"
            >
              {enquiryMutation.isPending && (
                <Loader2Icon className="size-4 animate-spin" />
              )}
              <span>Submit Enquiry</span>
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
