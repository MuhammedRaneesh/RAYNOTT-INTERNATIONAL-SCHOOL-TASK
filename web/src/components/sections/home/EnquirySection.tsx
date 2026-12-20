"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  Loader2Icon,
  PhoneIcon,
} from "lucide-react";
import {
  extractAdmissionApiError,
  useSubmitEnquiryMutation,
} from "@/components/sections/admissions/hooks/useAdmissions";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  homeEnquirySchema,
  type HomeEnquiryFormValues,
} from "./validation/enquiry.validation";

const GRADES = [
  "Pre-Primary Education (Nursery – KG)",
  "Primary Education (Grades 1 – 5)",
  "Middle School (Grades 6 – 8)",
  "Secondary Education (Grades 9 – 10)",
  "Senior Secondary Education (Grades 11 – 12)",
];

export function EnquirySection() {
  const [submittedValues, setSubmittedValues] =
    useState<HomeEnquiryFormValues | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const enquiryMutation = useSubmitEnquiryMutation();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<HomeEnquiryFormValues>({
    resolver: zodResolver(homeEnquirySchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      grade: GRADES[0],
      message: "",
    },
  });

  const onSubmit = async (values: HomeEnquiryFormValues) => {
    setServerError(null);
    try {
      await enquiryMutation.mutateAsync({
        parentName: values.parentName,
        studentName: values.studentName,
        mobile: values.phone,
        email: values.email,
        interestedClass: values.grade,
        contactMethod: "Phone Call",
        message: values.message,
        source: "home",
      });
      setSubmittedValues(values);
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      if (parsed.fieldErrors) {
        if (parsed.fieldErrors.mobile) {
          setError("phone", { message: parsed.fieldErrors.mobile });
        }
        if (parsed.fieldErrors.interestedClass) {
          setError("grade", { message: parsed.fieldErrors.interestedClass });
        }
        if (parsed.fieldErrors.parentName) {
          setError("parentName", { message: parsed.fieldErrors.parentName });
        }
        if (parsed.fieldErrors.studentName) {
          setError("studentName", { message: parsed.fieldErrors.studentName });
        }
        if (parsed.fieldErrors.email) {
          setError("email", { message: parsed.fieldErrors.email });
        }
        if (parsed.fieldErrors.message) {
          setError("message", { message: parsed.fieldErrors.message });
        }
      }
      setServerError(parsed.message);
    }
  };

  return (
    <section id="enquiry" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container>
        <div className="rounded-[20px] bg-primary text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance">
              Begin Your Child&apos;s Journey with Us!
            </h2>
            <p className="text-[16px] leading-[1.65] text-line/90 max-w-md">
              Share your details and our admissions team will reach out within one working day to schedule a campus visit.
            </p>
            <div className="border-t border-white/20 pt-5 mt-1 flex flex-col gap-2 text-[14.5px] text-line/90">
              <p className="inline-flex items-center gap-2 font-semibold text-white">
                <PhoneIcon className="size-4 text-accent" />
                <a href="tel:+918041238910" className="hover:text-accent transition-colors">
                  Admissions desk: {SCHOOL_INFO.admissionsPhone}
                </a>
              </p>
              <p>{SCHOOL_INFO.officeHours}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedValues ? (
              <div className="rounded-card bg-white text-ink p-8 flex flex-col items-start gap-3">
                <CheckCircle2Icon className="size-9 text-whatsapp" />
                <h3 className="font-display text-[22px] font-bold text-dark">
                  Enquiry received
                </h3>
                <p className="text-[15px] leading-[1.6] text-muted-foreground">
                  Thank you, <strong className="text-ink">{submittedValues.parentName}</strong>. Our admissions desk will reach out regarding{" "}
                  <strong className="text-ink">{submittedValues.studentName}</strong> ({submittedValues.grade}).
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="default"
                  onClick={() => {
                    reset();
                    setSubmittedValues(null);
                  }}
                >
                  Send another enquiry
                </Button>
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
                    className="sm:col-span-2 rounded-btn bg-white text-destructive px-4 py-3 text-[13.5px] font-medium flex items-start gap-2.5"
                  >
                    <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="student-name" className="text-white">
                    Student name
                  </Label>
                  <Input
                    id="student-name"
                    type="text"
                    placeholder="Enter student name"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                    {...register("studentName")}
                  />
                  {errors.studentName && (
                    <p role="alert" className="text-[12.5px] font-medium text-accent">
                      {errors.studentName.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="parent-name" className="text-white">
                    Parent name
                  </Label>
                  <Input
                    id="parent-name"
                    type="text"
                    placeholder="Enter parent name"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                    {...register("parentName")}
                  />
                  {errors.parentName && (
                    <p role="alert" className="text-[12.5px] font-medium text-accent">
                      {errors.parentName.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="phone" className="text-white">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98000 00000"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p role="alert" className="text-[12.5px] font-medium text-accent">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="text-white">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="parent@email.com"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p role="alert" className="text-[12.5px] font-medium text-accent">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <Label htmlFor="grade" className="text-white">
                    Class applying for
                  </Label>
                  <select
                    id="grade"
                    className="flex h-11 w-full rounded-btn border-0 bg-white px-3.5 py-2 text-[14px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    {...register("grade")}
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <Label htmlFor="message" className="text-white">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    rows={3}
                    placeholder="Questions about admissions, transport, or campus tour..."
                    className="border-0 bg-white focus-visible:ring-accent"
                    {...register("message")}
                  />
                </div>

                <div className="sm:col-span-2 pt-1">
                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={enquiryMutation.isPending}
                    className="h-11 px-7 text-[15px] focus-visible:ring-white focus-visible:ring-offset-primary"
                  >
                    {enquiryMutation.isPending && (
                      <Loader2Icon className="size-4 animate-spin" />
                    )}
                    <span>Enquire Now</span>
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
