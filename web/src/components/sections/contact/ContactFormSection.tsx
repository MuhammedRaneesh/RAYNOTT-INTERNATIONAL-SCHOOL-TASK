"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import {
  CONTACT_SUBJECTS,
  QUICK_CONTACT_LINKS,
} from "@/lib/contact-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactFormSchema,
  type ContactFormValues,
} from "./validation/contact.validation";

export function ContactFormSection() {
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: CONTACT_SUBJECTS[0],
      message: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    setSubmittedValues(values);
  };

  return (
    <section
      id="contact-form"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Send us a message
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground max-w-[54ch]">
                Have a question about admissions, fees, transport, or careers? Write to us and the right team will follow up.
              </p>
            </div>

            {submittedValues ? (
              <div className="rounded-[16px] border border-[#C6F0D6] bg-[#ECFDF3] p-6 flex items-start gap-3.5">
                <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[19px] font-bold text-dark">
                    Message preview recorded
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted-foreground max-w-[50ch]">
                    Thanks, {submittedValues.name}. Your note under{" "}
                    <strong className="text-dark">{submittedValues.subject}</strong> was captured locally for this frontend preview — connect your mail or CRM endpoint to send real messages.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      reset();
                      setSubmittedValues(null);
                    }}
                  >
                    Write another message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                noValidate
                className="rounded-[18px] border border-line bg-mist/45 p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    placeholder="Your full name"
                    className="bg-white"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 98000 00000"
                    className="bg-white"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    className="bg-white"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <select
                    id="contact-subject"
                    className="flex h-10 w-full rounded-[10px] border border-input bg-white px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("subject")}
                  >
                    {CONTACT_SUBJECTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="How can we help you?"
                    className="bg-white"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2 pt-1 flex flex-wrap items-center justify-between gap-3">
                  <Button type="submit" variant="accent" size="lg" className="h-11 px-7">
                    Send message
                  </Button>
                  <p className="text-[12.5px] text-muted-foreground">
                    Frontend preview — no email is sent until backend integration.
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 lg:pt-12 flex flex-col gap-6">
            <div className="border-t-2 border-primary pt-5">
              <h3 className="font-display text-[20px] font-bold text-dark">
                Looking for something specific?
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">
                Many common parent and applicant questions are answered directly on these pages.
              </p>

              <ul className="mt-4 divide-y divide-line border-t border-b border-line">
                {QUICK_CONTACT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 py-3.5 text-[14.5px] font-semibold text-dark hover:text-primary transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRightIcon className="size-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card bg-mist border border-line p-5">
              <p className="font-display text-[16.5px] font-bold text-dark">
                Planning an in-person tour?
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.58] text-muted-foreground">
                Visit our campus visit scheduler to pick a preferred date and time slot.
              </p>
              <Link
                href="/admissions/visit"
                className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline"
              >
                <span>Book a campus visit</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
