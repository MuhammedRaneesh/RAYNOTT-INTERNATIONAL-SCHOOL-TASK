"use client";

import React, { useState } from "react";
import { AlertCircleIcon, ClockIcon, Loader2Icon } from "lucide-react";
import { APPOINTMENT_PURPOSES } from "@/lib/admissions-data";
import { submitAppointmentRequest } from "@/lib/admissions-api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AppointmentSection() {
  const [form, setForm] = useState({
    parentName: "",
    contactNumber: "",
    email: "",
    purpose: APPOINTMENT_PURPOSES[0],
    preferredDate: "",
    preferredTime: "",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
    if (notice) setNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.contactNumber.trim() || !form.preferredDate) {
      setError("Enter parent name, contact number, and a preferred date.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const res = await submitAppointmentRequest(form);
    setSubmitting(false);
    setNotice(res.message);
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
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-[18px] border border-line bg-mist/60 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {error && (
            <div role="alert" className="sm:col-span-2 rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-destructive">
              {error}
            </div>
          )}
          {notice && (
            <div role="status" className="sm:col-span-2 rounded-btn border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-950 flex items-start gap-2.5">
              <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-amber-700" />
              <span>{notice}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-name">Parent Name *</Label>
            <Input id="appt-name" name="parentName" value={form.parentName} onChange={handleChange} placeholder="Enter parent name" required className="bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-phone">Contact Number *</Label>
            <Input id="appt-phone" name="contactNumber" type="tel" value={form.contactNumber} onChange={handleChange} placeholder="+91 98000 00000" required className="bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-email">Email</Label>
            <Input id="appt-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="parent@email.com" className="bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-purpose">Appointment Purpose</Label>
            <select id="appt-purpose" name="purpose" value={form.purpose} onChange={handleChange} className="flex h-10 w-full rounded-btn border border-input bg-white px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
              {APPOINTMENT_PURPOSES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-date">Preferred Date *</Label>
            <Input id="appt-date" name="preferredDate" type="date" value={form.preferredDate} onChange={handleChange} required className="bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="appt-time">Preferred Time</Label>
            <Input id="appt-time" name="preferredTime" type="time" value={form.preferredTime} onChange={handleChange} className="bg-white" />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="appt-msg">Message</Label>
            <Textarea id="appt-msg" name="message" value={form.message} onChange={handleChange} placeholder="Any topics you would like us to prepare for..." className="bg-white" />
          </div>
          <div className="sm:col-span-2 pt-1">
            <Button type="submit" variant="accent" size="lg" disabled={submitting} className="h-11 px-6">
              {submitting && <Loader2Icon className="size-4 animate-spin" />}
              <span>Request Appointment</span>
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
