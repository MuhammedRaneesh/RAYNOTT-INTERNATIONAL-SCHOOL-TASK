"use client";

import React, { useState } from "react";
import { AlertCircleIcon, Loader2Icon } from "lucide-react";
import { APPLICATION_CLASS_OPTIONS } from "@/lib/admissions-data";
import { submitAdmissionEnquiry } from "@/lib/admissions-api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CONTACT_METHODS = ["Phone Call", "Email", "WhatsApp"];

export function AdmissionEnquiry() {
  const [form, setForm] = useState({
    parentName: "",
    email: "",
    mobile: "",
    studentName: "",
    interestedClass: APPLICATION_CLASS_OPTIONS[0],
    contactMethod: CONTACT_METHODS[0],
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
    if (statusMessage) setStatusMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.mobile.trim() || !form.studentName.trim()) {
      setError("Enter parent name, mobile number, and student name.");
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const res = await submitAdmissionEnquiry(form);
    setSubmitting(false);
    setStatusMessage(res.message);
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
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-[18px] border border-line bg-white p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {error && (
            <div
              role="alert"
              className="sm:col-span-2 rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-destructive"
            >
              {error}
            </div>
          )}

          {statusMessage && (
            <div
              role="status"
              className="sm:col-span-2 rounded-btn border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-950 flex items-start gap-2.5"
            >
              <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-amber-700" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-parentName">Parent / Guardian Name *</Label>
            <Input
              id="enq-parentName"
              name="parentName"
              value={form.parentName}
              onChange={handleChange}
              placeholder="Enter parent name"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-studentName">Student Name *</Label>
            <Input
              id="enq-studentName"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-email">Email Address</Label>
            <Input
              id="enq-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="parent@email.com"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-mobile">Mobile Number *</Label>
            <Input
              id="enq-mobile"
              name="mobile"
              type="tel"
              value={form.mobile}
              onChange={handleChange}
              placeholder="+91 98000 00000"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-class">Interested Class</Label>
            <select
              id="enq-class"
              name="interestedClass"
              value={form.interestedClass}
              onChange={handleChange}
              className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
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
              name="contactMethod"
              value={form.contactMethod}
              onChange={handleChange}
              className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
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
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your question about admissions..."
            />
          </div>
          <div className="sm:col-span-2 pt-1">
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={submitting}
              className="h-11 px-6"
            >
              {submitting && <Loader2Icon className="size-4 animate-spin" />}
              <span>Submit Enquiry</span>
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
